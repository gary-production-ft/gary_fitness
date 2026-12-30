import React, { useState, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { RotateCw, RotateCcw, Sun, Zap, Move3d } from 'lucide-react';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { AnimatedButton } from '../../components/AnimatedButton/AnimatedButton';
import { ErrorBoundary } from '../../components/ErrorBoundary/ErrorBoundary';
import type { EquipmentModelId, LightingPreset } from '../../components/Three/EquipmentViewer3D';

const EquipmentViewer3D = lazy(() =>
  import('../../components/Three/EquipmentViewer3D').then((m) => ({ default: m.EquipmentViewer3D }))
);

interface LabAsset {
  id: EquipmentModelId;
  code: string;
  name: string;
  subtitle: string;
  description: string;
  specs: { label: string; value: string }[];
}

const LAB_ASSETS: LabAsset[] = [
  {
    id: 'plate',
    code: '01',
    name: 'CALIBRATED 25KG PLATE',
    subtitle: 'CNC-Machined Competition Steel',
    description:
      'Precision-calibrated to ±10g tolerance with a recessed brushed steel collar and platinum-anodized perimeter lock ring for zero barbell wobble.',
    specs: [
      { label: 'TOLERANCE', value: '± 10 GRAMS' },
      { label: 'COLLAR BORE', value: '50.4 MM' },
      { label: 'FINISH', value: 'OBSIDIAN ZINC' },
    ],
  },
  {
    id: 'dumbbell',
    code: '02',
    name: 'KNURLED TITANIUM DUMBBELL',
    subtitle: 'Anti-Roll 10-Facet Geometry',
    description:
      'Diamond-knurled 32mm ergonomic chrome shaft paired with chamfered, sound-dampened alloy heads scaling up to 60 kg on the main rack.',
    specs: [
      { label: 'KNURL DEPTH', value: '1.2 MM DIAMOND' },
      { label: 'RANGE', value: '2.5 – 60 KG' },
      { label: 'SHAFT', value: 'HARD CHROME' },
    ],
  },
  {
    id: 'kettlebell',
    code: '03',
    name: 'COMPETITION KETTLEBELL',
    subtitle: 'Single-Cast Ballistic Iron',
    description:
      'Uniform competition shell dimensions across every weight tier, finished with a smooth satin horn for high-rep snatches and explosive swings.',
    specs: [
      { label: 'CASTING', value: 'SINGLE-PIECE' },
      { label: 'HANDLE', value: '33 MM SATIN' },
      { label: 'BASE', value: 'CNC MILLED' },
    ],
  },
  {
    id: 'gyro',
    code: '04',
    name: 'GARY KINETIC CORE',
    subtitle: 'Biomechanics & Telemetry Standard',
    description:
      'Our architectural emblem representing balanced multi-planar strength, metabolic output, and recovery precision tracked across every training block.',
    specs: [
      { label: 'AXES', value: 'MULTI-PLANAR' },
      { label: 'TRACKING', value: 'PROGRESSIVE' },
      { label: 'STANDARD', value: 'FLAGSHIP' },
    ],
  },
];

export const EquipmentLab: React.FC = () => {
  const [selectedId, setSelectedId] = useState<EquipmentModelId>('plate');
  const [autoRotate, setAutoRotate] = useState(true);
  const [lightingPreset, setLightingPreset] = useState<LightingPreset>('studio');
  const [resetSignal, setResetSignal] = useState(0);

  const activeAsset = LAB_ASSETS.find((a) => a.id === selectedId) ?? LAB_ASSETS[0];

  return (
    <section
      id="equipment-lab"
      className="py-24 md:py-36 bg-[#060608] border-t border-white/[0.08] relative overflow-hidden"
    >
      {/* Subtle Radial Studio Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[520px] rounded-full bg-[#D4D4D8]/[0.05] blur-[150px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <SectionHeading
            sectionNumber="02"
            subtitle="INTERACTIVE 3D HARDWARE LAB"
            title="ENGINEERED"
            highlight="EQUIPMENT"
            editorialTag="in 360°"
            className="mb-0"
          />
          <p className="text-sm text-[#9898A4] max-w-md leading-relaxed">
            Drag to inspect our floor hardware in real-time 3D WebGL. Every plate, bar, and conditioning station is chosen for biomechanical precision.
          </p>
        </div>

        {/* Double-Bezel Split Studio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Interactive 3D Viewport */}
          <div className="lg:col-span-7 bezel-shell">
            <div className="bezel-core relative min-h-[380px] sm:min-h-[480px] lg:min-h-[540px] flex flex-col justify-between overflow-hidden bg-[radial-gradient(circle_at_50%_45%,rgba(212,212,216,0.08),rgba(12,12,15,0.96)_72%)]">
              {/* Top HUD */}
              <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 p-5 sm:p-6 pointer-events-none">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#060608]/80 border border-white/10">
                  <Move3d className="w-3.5 h-3.5 text-[#D4D4D8]" />
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#F6F6F2]">
                    DRAG TO ORBIT 360°
                  </span>
                </div>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#D4D4D8] px-3 py-1.5 rounded-full bg-[#D4D4D8]/10 border border-[#D4D4D8]/30">
                  SPEC // {activeAsset.code}
                </span>
              </div>

              {/* 3D Canvas Stage */}
              <div className="absolute inset-0 z-10">
                <ErrorBoundary compact fallbackTitle="3D STUDIO PREVIEW">
                  <Suspense
                    fallback={
                      <div className="w-full h-full flex items-center justify-center font-mono-tech text-xs text-[#9898A4] uppercase tracking-widest">
                        Initializing 3D Studio...
                      </div>
                    }
                  >
                    <EquipmentViewer3D
                      modelId={selectedId}
                      autoRotate={autoRotate}
                      lightingPreset={lightingPreset}
                      resetSignal={resetSignal}
                    />
                  </Suspense>
                </ErrorBoundary>
              </div>

              {/* Bottom Studio Controls */}
              <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 p-5 sm:p-6 mt-auto pointer-events-none">
                <div className="flex flex-wrap items-center gap-2 pointer-events-auto">
                  <button
                    type="button"
                    onClick={() => setAutoRotate((v) => !v)}
                    aria-pressed={autoRotate}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full font-mono-tech text-[10px] uppercase tracking-wider border transition-colors min-h-[38px] ${
                      autoRotate
                        ? 'bg-[#D4D4D8] text-[#060608] border-[#D4D4D8] font-bold'
                        : 'bg-[#060608]/85 text-[#F6F6F2] border-white/15 hover:border-white/35'
                    }`}
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>{autoRotate ? 'Auto-Spin On' : 'Auto-Spin Off'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setLightingPreset((p) => (p === 'studio' ? 'volt' : 'studio'))
                    }
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full font-mono-tech text-[10px] uppercase tracking-wider bg-[#060608]/85 text-[#F6F6F2] border border-white/15 hover:border-[#D4D4D8]/60 transition-colors min-h-[38px]"
                  >
                    {lightingPreset === 'studio' ? (
                      <>
                        <Sun className="w-3.5 h-3.5 text-[#D4D4D8]" />
                        <span>Studio Chrome</span>
                      </>
                    ) : (
                      <>
                        <Zap className="w-3.5 h-3.5 text-[#D4D4D8]" />
                        <span>Platinum Rim</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setResetSignal((n) => n + 1)}
                    aria-label="Reset 3D camera angle"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#060608]/85 text-[#9898A4] hover:text-[#D4D4D8] border border-white/15 hover:border-[#D4D4D8]/60 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>

                <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9898A4]">
                  REALTIME WEBGL PBR
                </span>
              </div>
            </div>
          </div>

          {/* Right: Hardware Selector & Spec Telemetry */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Asset Tabs */}
            <div className="grid grid-cols-2 gap-3" role="tablist" aria-label="3D equipment selector">
              {LAB_ASSETS.map((asset) => {
                const isActive = asset.id === selectedId;
                return (
                  <button
                    key={asset.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedId(asset.id)}
                    className={`text-left p-4 rounded-2xl border transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] min-h-[72px] ${
                      isActive
                        ? 'bg-[#D4D4D8] text-[#060608] border-[#D4D4D8] shadow-[0_12px_32px_-10px_rgba(212,212,216,0.45)]'
                        : 'bg-[#101014] text-[#F6F6F2] border-white/[0.08] hover:border-white/25'
                    }`}
                  >
                    <span
                      className={`font-mono-tech text-[10px] uppercase tracking-[0.2em] block mb-1 ${
                        isActive ? 'text-[#060608]/75 font-bold' : 'text-[#D4D4D8]'
                      }`}
                    >
                      MODEL {asset.code}
                    </span>
                    <span className="font-display text-xl tracking-wide leading-none block">
                      {asset.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Hardware Detail Card */}
            <motion.div
              key={activeAsset.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
              className="bezel-shell flex-1"
            >
              <div className="bezel-core p-6 sm:p-7 h-full flex flex-col justify-between gap-6">
                <div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#D4D4D8] block mb-2">
                    {activeAsset.subtitle}
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl text-[#F6F6F2] tracking-wide mb-3">
                    {activeAsset.name}
                  </h3>
                  <p className="text-sm text-[#9898A4] leading-relaxed">
                    {activeAsset.description}
                  </p>
                </div>

                {/* Spec Grid */}
                <div className="grid grid-cols-3 gap-2.5 pt-5 border-t border-white/[0.08]">
                  {activeAsset.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="p-3 rounded-xl bg-[#0A0A0D] border border-white/[0.06]"
                    >
                      <p className="font-mono-tech text-[9px] uppercase tracking-[0.18em] text-[#9898A4] mb-1">
                        {spec.label}
                      </p>
                      <p className="font-mono-tech text-xs font-bold text-[#F6F6F2]">
                        {spec.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <AnimatedButton to="/register" variant="primary" showTrailingBadge className="w-full justify-between">
                    <span>Test This Floor In Person</span>
                  </AnimatedButton>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
