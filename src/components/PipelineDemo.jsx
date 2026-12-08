import { useState } from 'react';
import { Check, RotateCcw, StepForward } from 'lucide-react';

// Illustrative walk-through of the kind of workflow Sairaj builds
// (requests, approvals, audit trail). Sample data only: not a real record.
const STAGES = [
  { label: 'Raised', actor: 'Requester', log: 'Request raised by Requester' },
  { label: 'Reviewed', actor: 'Manager', log: 'Reviewed by Manager' },
  { label: 'Approved', actor: 'Finance', log: 'Approved by Finance' },
  { label: 'PO issued', actor: 'Procurement', log: 'PO issued by Procurement' },
];

const clock = () =>
  new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

export default function PipelineDemo() {
  const [times, setTimes] = useState(() => [clock()]);
  const done = times.length;
  const complete = done === STAGES.length;
  const log = times.map((time, i) => ({ time, text: STAGES[i].log }));
  const last = log[done - 1];

  const advance = () => {
    const time = clock();
    setTimes((current) => current.length < STAGES.length ? [...current, time] : current);
  };

  return (
    <div
      role="group"
      aria-label="Illustrative approval workflow demo"
      className="demo-panel relative min-w-0 rounded-[1.4rem] border border-line p-4 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-display text-lg font-semibold leading-tight">Purchase request PR-0001</p>
          <p className="mt-1 text-sm text-muted">A request moving through approval</p>
        </div>
        <span className="chip shrink-0 !py-0.5 text-xs">Sample data</span>
      </div>

      <ol className="mt-6 space-y-0">
        {STAGES.map((stage, i) => {
          const state = i < done ? 'done' : i === done ? 'current' : 'todo';
          return (
            <li key={stage.label} className="relative flex gap-4 pb-5 last:pb-0">
              {i < STAGES.length - 1 && (
                <span
                  aria-hidden="true"
                  className={`absolute left-[13px] top-7 h-[calc(100%-1.75rem)] w-px transition-colors duration-500 ${
                    i < done - 1 ? 'bg-approve' : 'bg-line'
                  }`}
                />
              )}
              <span
                aria-hidden="true"
                className={`relative z-10 grid h-[27px] w-[27px] shrink-0 place-items-center rounded-full border transition-colors duration-500 ${
                  state === 'done'
                    ? 'border-approve bg-approve text-bg'
                    : state === 'current'
                    ? 'border-signal bg-bg animate-pulse-ring'
                    : 'border-line bg-bg'
                }`}
              >
                {state === 'done' && <Check size={15} strokeWidth={3} />}
                {state === 'current' && <span className="h-2 w-2 rounded-full bg-signal" />}
              </span>
              <div className="flex flex-1 items-baseline justify-between gap-3">
                <span className={`font-medium ${state === 'todo' ? 'text-muted' : 'text-ink'}`}>
                  {stage.label}
                  <span className="sr-only">{state === 'done' ? ' (complete)' : state === 'current' ? ' (waiting)' : ' (not started)'}</span>
                </span>
                <span className="text-sm text-muted">{stage.actor}</span>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-6 rounded-lg border border-line bg-bg/60 p-3.5">
        <p className="text-xs text-muted">Audit trail</p>
        <ul className="mt-2 min-h-[6.5rem] space-y-1 font-mono text-[0.8rem] leading-relaxed">
          {log.map((l, i) => (
            <li key={`${l.time}-${i}`} className="motion-safe:animate-[log-in_0.35s_ease-out_both] flex gap-3">
              <span className="shrink-0 text-muted">{l.time}</span>
              <span className={i === log.length - 1 ? 'text-ink' : 'text-muted'}>{l.text}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="sr-only" aria-live="polite">{last.text}</p>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={advance}
          disabled={complete}
          className="btn btn-ghost !min-h-[44px] px-5 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-line disabled:hover:text-ink"
        >
          <StepForward size={16} aria-hidden="true" />
          Next step
        </button>
        <button type="button" onClick={() => setTimes([clock()])} className="btn !min-h-[44px] px-4 text-muted hover:text-ink">
          <RotateCcw size={16} aria-hidden="true" />
          Replay
        </button>
        {complete && (
          <span
            key="stamp"
            className="ml-auto rounded-md border-2 border-approve px-2.5 py-1 font-display text-sm font-semibold uppercase tracking-wide text-approve motion-safe:animate-stamp"
            style={{ transform: 'rotate(-4deg)' }}
          >
            PO issued
          </span>
        )}
      </div>
    </div>
  );
}
