type ProcessStep = {
  number: string;
  title: string;
  copy: string;
};

export function ProcessTimeline({ steps }: { steps: readonly ProcessStep[] }) {
  return (
    <ol className="grid gap-0 border-y lg:grid-cols-5">
      {steps.map((step, index) => (
        <li key={step.number} className="relative flex flex-col gap-4 border-b py-8 last:border-b-0 lg:border-r lg:border-b-0 lg:px-6 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0">
          <div className="flex items-center gap-3">
            <span className="grid size-8 place-items-center rounded-full bg-primary font-mono text-xs text-primary-foreground">
              {index + 1}
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">{step.number}</span>
          </div>
          <h3 className="text-xl font-medium tracking-[-0.025em]">{step.title}</h3>
          <p className="text-sm leading-6 text-muted-foreground">{step.copy}</p>
        </li>
      ))}
    </ol>
  );
}
