import { useState } from 'react'
import { GlobalSafetyHUD } from './components/GlobalSafetyHUD'

// ─── Tab definitions ─────────────────────────────────────────────────────────

type TabId = 'synth' | 'telemetry' | 'homologation'

interface Tab {
  id: TabId
  label: string
  shortLabel: string
}

const TABS: Tab[] = [
  { id: 'synth',        label: 'Synth Workspace',    shortLabel: 'SYNTH'        },
  { id: 'telemetry',    label: 'Telemetry Mappers',  shortLabel: 'TELEMETRY'    },
  { id: 'homologation', label: 'Homologation Report', shortLabel: 'HOMOLOGATION' },
]

// ─── App root ─────────────────────────────────────────────────────────────────

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('synth')

  return (
    /* Functional Futurism shell — slate-900 base, full-screen flex column */
    <div className="flex flex-col h-screen w-screen bg-slate-900 text-slate-100 overflow-hidden">

      {/* ── Persistent safety header ────────────────────────────────────── */}
      <GlobalSafetyHUD />

      {/* ── Tab navigation bar ──────────────────────────────────────────── */}
      <nav className="flex items-end gap-0 px-6 pt-3 bg-slate-950 border-b border-slate-700">
        {TABS.map((tab) => (
          <TabButton
            key={tab.id}
            tab={tab}
            isActive={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
          />
        ))}
      </nav>

      {/* ── Main workspace ──────────────────────────────────────────────── */}
      <main className="flex-1 overflow-auto">
        {activeTab === 'synth'        && <SynthWorkspace />}
        {activeTab === 'telemetry'    && <TelemetryMappers />}
        {activeTab === 'homologation' && <HomologationReport />}
      </main>
    </div>
  )
}

// ─── Tab button ──────────────────────────────────────────────────────────────

interface TabButtonProps {
  tab: Tab
  isActive: boolean
  onClick: () => void
}

function TabButton({ tab, isActive, onClick }: TabButtonProps) {
  return (
    <button
      onClick={onClick}
      className={[
        'px-5 py-2 text-[10px] tracking-[0.2em] uppercase font-semibold',
        'border-t border-x rounded-t transition-colors duration-150 focus:outline-none',
        isActive
          ? 'bg-slate-900 border-slate-600 text-asd-cyan border-b-slate-900 -mb-px'
          : 'bg-slate-950 border-transparent text-slate-500 hover:text-slate-300',
      ].join(' ')}
    >
      {tab.shortLabel}
    </button>
  )
}

// ─── Tab panels ──────────────────────────────────────────────────────────────

function SynthWorkspace() {
  return (
    <section className="flex flex-col items-center justify-center h-full gap-4 p-8">
      <GridLines />
      <h2 className="text-xl font-bold tracking-widest text-asd-cyan uppercase">
        Synth Workspace
      </h2>
      <p className="text-slate-500 text-sm max-w-md text-center">
        VST instrument and effect chain editor. Load VST3 plugins, route audio
        signals, and design the AVAS sound profile here.
      </p>
      <Placeholder label="VST Plugin Rack — coming soon" />
    </section>
  )
}

function TelemetryMappers() {
  return (
    <section className="flex flex-col items-center justify-center h-full gap-4 p-8">
      <GridLines />
      <h2 className="text-xl font-bold tracking-widest text-asd-amber uppercase">
        Telemetry Mappers
      </h2>
      <p className="text-slate-500 text-sm max-w-md text-center">
        Map vehicle CAN-bus telemetry signals (speed, RPM, load) to synthesizer
        parameters via configurable curve editors.
      </p>
      <Placeholder label="CAN Signal Mapper — coming soon" />
    </section>
  )
}

function HomologationReport() {
  return (
    <section className="flex flex-col items-center justify-center h-full gap-4 p-8">
      <GridLines />
      <h2 className="text-xl font-bold tracking-widest text-asd-green uppercase">
        Homologation Report
      </h2>
      <p className="text-slate-500 text-sm max-w-md text-center">
        Generate UN Regulation No. 138 / ISO 16254 compliance reports. Export
        frequency-weighted SPL curves and pass/fail certificates.
      </p>
      <Placeholder label="NVH Report Generator — coming soon" />
    </section>
  )
}

// ─── Decorative helpers ───────────────────────────────────────────────────────

/** Subtle grid background — the "futurism" texture. */
function GridLines() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 opacity-[0.03]"
      style={{
        backgroundImage:
          'linear-gradient(to right, #94a3b8 1px, transparent 1px),' +
          'linear-gradient(to bottom, #94a3b8 1px, transparent 1px)',
        backgroundSize: '40px 40px',
      }}
    />
  )
}

/** Empty-state card shown before a panel is implemented. */
function Placeholder({ label }: { label: string }) {
  return (
    <div className="mt-4 px-8 py-4 rounded border border-dashed border-slate-700 text-slate-600 text-xs tracking-widest uppercase">
      {label}
    </div>
  )
}
