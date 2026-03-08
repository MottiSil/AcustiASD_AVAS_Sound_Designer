/**
 * GlobalSafetyHUD — always-on-top status bar.
 *
 * Displays system-level safety indicators for the AcustiASD NVH homologation
 * tool: DSP engine heartbeat, audio device status, and app version.
 */
export function GlobalSafetyHUD() {
  return (
    <header className="flex items-center justify-between px-6 py-2 bg-slate-950 border-b border-slate-700 select-none">
      {/* Left — brand wordmark */}
      <div className="flex items-center gap-3">
        <span className="text-[10px] font-bold tracking-[0.25em] text-asd-cyan uppercase">
          AcustiASD
        </span>
        <span className="text-[10px] text-slate-500 tracking-widest uppercase">
          AVAS Sound Designer
        </span>
        <span className="px-1.5 py-0.5 text-[9px] rounded bg-asd-cyan/10 text-asd-cyan border border-asd-cyan/30 tracking-widest">
          v2.0
        </span>
      </div>

      {/* Centre — safety indicator pills */}
      <div className="flex items-center gap-4">
        <StatusPill label="DSP ENGINE" status="nominal" />
        <StatusPill label="AUDIO I/O"  status="nominal" />
        <StatusPill label="VST HOST"   status="idle"    />
      </div>

      {/* Right — system clock placeholder */}
      <div className="text-[10px] text-slate-500 tabular-nums tracking-widest">
        NVH HOMOLOGATION TOOL
      </div>
    </header>
  )
}

// ─── Internal helpers ────────────────────────────────────────────────────────

type PillStatus = 'nominal' | 'warning' | 'fault' | 'idle'

interface StatusPillProps {
  label: string
  status: PillStatus
}

function StatusPill({ label, status }: StatusPillProps) {
  const statusStyles: Record<PillStatus, string> = {
    nominal: 'bg-asd-green/10 text-asd-green border-asd-green/30',
    warning: 'bg-asd-amber/10 text-asd-amber border-asd-amber/30',
    fault:   'bg-asd-red/10  text-asd-red   border-asd-red/30',
    idle:    'bg-slate-700/30 text-slate-400  border-slate-600/40',
  }

  const dotStyles: Record<PillStatus, string> = {
    nominal: 'bg-asd-green animate-pulse',
    warning: 'bg-asd-amber animate-pulse',
    fault:   'bg-asd-red   animate-ping',
    idle:    'bg-slate-500',
  }

  return (
    <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded border text-[9px] tracking-widest uppercase ${statusStyles[status]}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dotStyles[status]}`} />
      {label}
    </div>
  )
}
