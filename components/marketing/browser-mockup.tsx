import CheckIcon from "lucide-react/dist/esm/icons/check.mjs";
import Code2Icon from "lucide-react/dist/esm/icons/code-2.mjs";
import SearchIcon from "lucide-react/dist/esm/icons/search.mjs";
import WrenchIcon from "lucide-react/dist/esm/icons/wrench.mjs";
import { BorderBeam } from "@/components/ui/border-beam";

const capabilities = [
  { icon: Code2Icon, label: "Website", value: "Clear, fast, responsive" },
  { icon: SearchIcon, label: "SEO", value: "Structure built in" },
  { icon: WrenchIcon, label: "Care", value: "Support after launch" },
] as const;

export function BrowserMockup() {
  return (
    <div className="relative mx-auto w-full max-w-2xl" aria-label="Preview of a Watermelon Web project system">
      <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-card/95 shadow-2xl shadow-black/30">
        <div className="flex items-center gap-2 border-b px-4 py-3">
          <span className="size-2 rounded-full bg-primary" />
          <span className="size-2 rounded-full bg-muted-foreground/30" />
          <span className="size-2 rounded-full bg-muted-foreground/30" />
          <div className="ml-3 h-6 flex-1 rounded-md bg-muted" />
        </div>
        <div className="grid min-h-80 gap-5 p-5 sm:grid-cols-[1.25fr_0.75fr] sm:p-7">
          <div className="flex flex-col justify-between rounded-xl bg-secondary p-6">
            <div className="flex flex-col gap-3">
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground">Business website</span>
              <p className="max-w-[11ch] text-3xl font-medium leading-none tracking-[-0.045em] sm:text-4xl">Built to look sharp and work hard.</p>
            </div>
            <div className="mt-10 h-2 w-24 rounded-full bg-primary" />
          </div>
          <div className="flex flex-col gap-3">
            {capabilities.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-3 rounded-xl border bg-background p-4">
                <Icon aria-hidden="true" className="text-primary" />
                <div><p className="font-medium">{label}</p><p className="text-xs text-muted-foreground">{value}</p></div>
              </div>
            ))}
          </div>
        </div>
        <BorderBeam colorFrom="#f47a70" colorTo="#6ac48f" duration={9} size={120} />
      </div>
      <div className="absolute -bottom-5 -left-3 hidden rounded-xl border border-white/15 bg-card p-4 shadow-xl sm:block">
        <p className="mb-3 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground">Project path</p>
        <div className="flex items-center gap-2 text-sm"><CheckIcon aria-hidden="true" className="text-primary" />Design → Build → Launch</div>
      </div>
    </div>
  );
}
