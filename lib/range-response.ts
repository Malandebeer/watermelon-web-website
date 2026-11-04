/** Preserve byte-range playback for videos served by Workers Static Assets. */
export async function withByteRange(request: Request, asset: Response, knownSize?: number): Promise<Response> {
  if (asset.status !== 200) return asset;
  const size = knownSize ?? Number(asset.headers.get("Content-Length"));
  if (!Number.isSafeInteger(size) || size <= 0) return asset;
  const headers = new Headers(asset.headers);
  headers.set("Accept-Ranges", "bytes");
  const range = request.headers.get("Range");
  const ifRange = request.headers.get("If-Range");
  const modified = asset.headers.get("Last-Modified");
  const validatorMatches = !ifRange || ifRange === asset.headers.get("ETag") ||
    (Boolean(modified) && Number.isFinite(Date.parse(ifRange)) && Date.parse(modified!) <= Date.parse(ifRange));
  const match = validatorMatches && range?.match(/^bytes=(\d*)-(\d*)$/);
  if (!match || (!match[1] && !match[2])) return new Response(asset.body, { status: 200, headers });
  const suffix = !match[1];
  const start = suffix ? Math.max(0, size - Number(match[2])) : Number(match[1]);
  const end = suffix || !match[2] ? size - 1 : Math.min(size - 1, Number(match[2]));
  if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start >= size || end < start) {
    await asset.body?.cancel();
    headers.set("Content-Range", `bytes */${size}`);
    headers.set("Content-Length", "0");
    return new Response(null, { status: 416, headers });
  }
  headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
  headers.set("Content-Length", String(end - start + 1));
  if (request.method === "HEAD" || !asset.body) {
    await asset.body?.cancel();
    return new Response(null, { status: 206, headers });
  }
  const reader = asset.body.getReader();
  let skip = start;
  let remaining = end - start + 1;
  const body = new ReadableStream<Uint8Array>({
    async pull(controller) {
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) { controller.close(); return; }
          if (skip >= value.byteLength) { skip -= value.byteLength; continue; }
          const chunk = value.subarray(skip, Math.min(value.byteLength, skip + remaining));
          skip = 0;
          remaining -= chunk.byteLength;
          controller.enqueue(chunk);
          if (remaining === 0) { controller.close(); await reader.cancel(); }
          return;
        }
      } catch (error) { controller.error(error); }
    },
    cancel(reason) { return reader.cancel(reason); },
  });
  return new Response(body, { status: 206, headers });
}
