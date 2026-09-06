"use client";

import { useEffect, useRef, useState } from "react";

/** A typographic sculpture. No image download, no WebGL, and no offscreen work. */
export function AsciiMelon() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0, height = 0, angle = .4, frame = 0, last = 0;
    let inView = true;
    let pointer = { x: -2000, y: -2000 };
    const chars = " .:+*oxO08@";
    function draw() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, width, height);
      const radius = Math.min(height * .455, width * .34, 215);
      const cx = width / 2, cy = height / 2;
      const cell = width < 600 ? 6 : 7;
      const rowHeight = cell * 1.4;
      ctx.font = `700 ${cell + 2}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      ctx.textBaseline = "middle";
      for (let y = 0; y < height; y += rowHeight) {
        for (let x = 0; x < width; x += cell) {
          const nx = (x-cx)/radius, ny = (y-cy)/radius;
          const d = nx*nx+ny*ny;
          const cursor = Math.max(0,1-Math.hypot(x-pointer.x,y-pointer.y)/100);
          if (d <= 1) {
            const z = Math.sqrt(1-d);
            const longitude = Math.atan2(nx,z)+angle;
            const latitude = Math.asin(ny);
            const stripe = Math.sin(longitude*11+Math.sin(latitude*4)*.35);
            const light = .25 + .75*Math.max(0,z*.8-nx*.25-ny*.18);
            const intensity = Math.max(.1,Math.min(1,(stripe>.12 ? .92 : .27)*light + cursor*.2));
            ctx.fillStyle = cursor>.1 ? `rgba(152,65,51,${.35+intensity*.65})` : `rgba(29,53,41,${.45+intensity*.55})`;
            ctx.fillText(chars[Math.min(chars.length-1,Math.floor(intensity*chars.length))],x,y);
          } else {
            const trail = Math.exp(-Math.abs(ny)*3.8) * Math.exp(-Math.max(0,Math.abs(nx)-1)*1.5);
            const wave = Math.sin(nx*5+ny*7+angle*2);
            if (trail > .025 && wave>.05) {
              ctx.fillStyle = `rgba(29,53,41,${trail*.35})`;
              ctx.fillText(trail>.4 ? ":" : ".",x,y);
            }
          }
        }
      }
    }
    function tick(now:number) {
      frame = 0;
      if (!inView || document.hidden || media.matches || pausedRef.current) return;
      if (now-last >= 50) { angle += .006; draw(); last=now; }
      frame=requestAnimationFrame(tick);
    }
    function resume() {
      if (!frame && inView && !document.hidden && !media.matches && !pausedRef.current) frame=requestAnimationFrame(tick);
    }
    function resize() {
      if (!canvas || !ctx) return;
      const bounds=canvas.getBoundingClientRect(); width=bounds.width; height=bounds.height;
      const dpr=Math.min(window.devicePixelRatio||1,2);
      canvas.width=Math.round(width*dpr); canvas.height=Math.round(height*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0); draw();
    }
    function onMove(event:PointerEvent) { if (!canvas || media.matches) return; const r=canvas.getBoundingClientRect(); pointer={x:event.clientX-r.left,y:event.clientY-r.top}; if(pausedRef.current)draw(); }
    function onLeave() {pointer={x:-2000,y:-2000};draw();}
    function onPreference() {if(frame)cancelAnimationFrame(frame);frame=0;draw();resume();}
    const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(canvas);
    const observer=new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;if(!inView){cancelAnimationFrame(frame);frame=0;}else resume();});observer.observe(canvas);
    canvas.addEventListener("pointermove",onMove);canvas.addEventListener("pointerleave",onLeave);
    canvas.addEventListener("animation-toggle",onPreference);
    document.addEventListener("visibilitychange",onPreference);media.addEventListener("change",onPreference);
    resize();resume();
    return()=>{cancelAnimationFrame(frame);resizeObserver.disconnect();observer.disconnect();canvas.removeEventListener("pointermove",onMove);canvas.removeEventListener("pointerleave",onLeave);canvas.removeEventListener("animation-toggle",onPreference);document.removeEventListener("visibilitychange",onPreference);media.removeEventListener("change",onPreference);};
  }, []);

  return <><canvas ref={canvasRef} aria-hidden="true" /><button type="button" className="ascii-motion-control" aria-label={paused ? "Play artwork animation" : "Pause artwork animation"} aria-pressed={paused} onClick={()=>{pausedRef.current=!paused;setPaused(!paused);canvasRef.current?.dispatchEvent(new Event("animation-toggle"));}}>{paused ? "Play motion" : "Pause motion"}</button></>;
}
