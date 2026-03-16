"use client";

interface MaterialsPanelProps {
  oilType: string;
  alkaliType: string;
  onOilChange: (v: string) => void;
  onAlkaliChange: (v: string) => void;
}

export default function MaterialsPanel({
  oilType,
  alkaliType,
  onOilChange,
  onAlkaliChange,
}: MaterialsPanelProps) {
  return (
    <div className="bg-slate-800/60 border border-slate-700 rounded-2xl p-5 space-y-5">
      <h3 className="text-emerald-400 font-bold text-lg flex items-center gap-2">
        <span className="text-2xl">🧪</span>
        Реагенттерді таңдаңыз
      </h3>

      {/* Oil selector */}
      <div className="space-y-2">
        <label className="text-sm text-slate-300 font-medium block">
          Май түрі:
        </label>
        <div className="grid grid-cols-2 gap-2">
          {[
            { value: "sunflower", label: "🌻 Күнбағыс майы", sub: "Linoleic acid C18:2" },
            { value: "olive", label: "🫒 Зайтун майы", sub: "Oleic acid C18:1" },
          ].map((opt) => (
            <button
              key={opt.value}
              onClick={() => onOilChange(opt.value)}
              className={`p-3 rounded-xl border text-left transition-all ${
                oilType === opt.value
                  ? "bg-amber-900/40 border-amber-500 text-amber-300"
                  : "bg-slate-900/40 border-slate-600 text-slate-400 hover:border-slate-500"
              }`}
            >
              <div className="font-medium text-sm">{opt.label}</div>
              <div className="text-xs mt-0.5 opacity-70">{opt.sub}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Alkali selector */}
      <div className="space-y-2">
        <label className="text-sm text-slate-300 font-medium block">
          Сілті түрі:
        </label>
        <div className="grid grid-cols-2 gap-2">
          {[
            { value: "NaOH", label: "⬜ NaOH", sub: "Қатты сабын үшін" },
            { value: "KOH", label: "🟡 KOH", sub: "Суйық сабын үшін" },
          ].map((opt) => (
            <button
              key={opt.value}
              onClick={() => onAlkaliChange(opt.value)}
              className={`p-3 rounded-xl border text-left transition-all ${
                alkaliType === opt.value
                  ? "bg-blue-900/40 border-blue-500 text-blue-300"
                  : "bg-slate-900/40 border-slate-600 text-slate-400 hover:border-slate-500"
              }`}
            >
              <div className="font-medium text-sm">{opt.label}</div>
              <div className="text-xs mt-0.5 opacity-70">{opt.sub}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Properties info */}
      <div className="bg-slate-900/50 rounded-xl p-3 space-y-2 text-xs">
        <div className="text-slate-400 uppercase tracking-wide font-medium mb-2">Сипаттамалар:</div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-slate-400">
          <span className="text-slate-500">Май көлемі:</span>
          <span className="text-amber-300">30 мл</span>
          <span className="text-slate-500">Сілті мөлшері:</span>
          <span className="text-blue-300">10 г</span>
          <span className="text-slate-500">Су:</span>
          <span className="text-slate-300">20 мл</span>
          <span className="text-slate-500">Этанол:</span>
          <span className="text-purple-300">10 мл</span>
          <span className="text-slate-500">Қыздыру:</span>
          <span className="text-orange-300">30–40 мин</span>
          <span className="text-slate-500">Нәтиже:</span>
          <span className="text-emerald-300">
            {alkaliType === "NaOH" ? "Қатты сабын" : "Суйық сабын"}
          </span>
        </div>
      </div>

      {/* Safety note */}
      <div className="bg-red-950/30 border border-red-700/30 rounded-xl p-3 flex gap-2 text-xs text-red-300">
        <span className="text-lg leading-none">⚠️</span>
        <div>
          <div className="font-semibold mb-1">Қауіпсіздік ережелері:</div>
          <ul className="space-y-0.5 text-red-400/80">
            <li>• Көзілдірік және қолғап кию міндетті</li>
            <li>• NaOH суда ерігенде жылу бөлінеді (экзотермиялық)</li>
            <li>• Сілтіні баяу, мұқият қосыңыз</li>
            <li>• Балалар қадағалаусыз жұмыс жасамасын</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
