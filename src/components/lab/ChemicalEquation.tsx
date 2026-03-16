"use client";

interface ChemicalEquationProps {
  oilType: string;
  alkaliType: string;
}

export default function ChemicalEquation({ oilType, alkaliType }: ChemicalEquationProps) {
  const isNaOH = alkaliType === "NaOH";
  const cation = isNaOH ? "Na" : "K";
  const soapName = isNaOH ? "натрий карбоксилаты (қатты сабын)" : "калий карбоксилаты (суйық сабын)";

  // Fatty acid tail depending on oil
  const fattyAcid =
    oilType === "sunflower"
      ? "C₁₇H₃₃COO" // Linoleic-ish for sunflower
      : "C₁₇H₃₃COO"; // Oleic for olive — same formula shown simplified

  const oilFormula =
    oilType === "sunflower"
      ? "C₃H₅(OOCС₁₇H₃₁)₃"
      : "C₃H₅(OOCС₁₇H₃₃)₃";

  const soapFormula = `${fattyAcid}${cation}`;

  return (
    <div className="bg-slate-800/60 rounded-2xl border border-slate-700 p-5 space-y-5">
      <h3 className="text-emerald-400 font-bold text-lg flex items-center gap-2">
        <span className="text-2xl">⚗️</span>
        Химиялық теңдеу
      </h3>

      {/* Main saponification equation */}
      <div className="overflow-x-auto">
        <div className="bg-slate-900/70 rounded-xl p-4 font-mono text-sm min-w-max">
          <div className="text-slate-300 mb-3 text-xs uppercase tracking-wider">Сабындану реакциясы (Saponification):</div>
          <div className="flex items-center gap-2 flex-wrap text-base">
            <span className="text-amber-300 font-bold">{oilFormula}</span>
            <span className="text-slate-400">+</span>
            <span className="text-blue-300 font-bold">3{cation}OH</span>
            <span className="text-slate-400 mx-1">→</span>
            <span className="text-emerald-300 font-bold">3 {soapFormula}</span>
            <span className="text-slate-400">+</span>
            <span className="text-pink-300 font-bold">C₃H₅(OH)₃</span>
          </div>
          <div className="flex items-center gap-2 flex-wrap mt-2 text-xs text-slate-500">
            <span className="text-amber-500">Триглицерид (май)</span>
            <span>+</span>
            <span className="text-blue-500">{isNaOH ? "Натрий гидроксиді" : "Калий гидроксиді"}</span>
            <span>→</span>
            <span className="text-emerald-500">{soapName}</span>
            <span>+</span>
            <span className="text-pink-500">Глицерин</span>
          </div>
        </div>
      </div>

      {/* Triglyceride structure visual */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-slate-900/50 rounded-xl p-4">
          <div className="text-xs text-slate-400 mb-3 uppercase tracking-wide">Триглицеридтің құрылымы</div>
          <div className="font-mono text-xs space-y-1 text-slate-300">
            <div className="flex items-center gap-1">
              <span className="text-pink-400">CH₂</span>
              <span className="text-slate-500">—O—CO—</span>
              <span className="text-amber-400">R₁</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-pink-400">│</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-pink-400">CH</span>
              <span className="text-slate-500"> —O—CO—</span>
              <span className="text-amber-400">R₂</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-pink-400">│</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-pink-400">CH₂</span>
              <span className="text-slate-500">—O—CO—</span>
              <span className="text-amber-400">R₃</span>
            </div>
            <div className="mt-2 text-slate-500 text-xs">
              R = {oilType === "sunflower" ? "C₁₇H₃₁ (линол қышқылы)" : "C₁₇H₃₃ (олеин қышқылы)"}
            </div>
          </div>
        </div>

        <div className="bg-slate-900/50 rounded-xl p-4">
          <div className="text-xs text-slate-400 mb-3 uppercase tracking-wide">Гидролиз механизмі</div>
          <div className="space-y-2 text-xs text-slate-300">
            <div className="flex items-start gap-2">
              <span className="text-blue-400 font-bold mt-0.5">1.</span>
              <span><span className="text-blue-300">OH⁻</span> иоңы эфир байланысына шабуыл жасайды</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-blue-400 font-bold mt-0.5">2.</span>
              <span>Тетраэдрлік аралық қосылыс түзіледі</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-blue-400 font-bold mt-0.5">3.</span>
              <span><span className="text-pink-300">—OR</span> тобы кетеді → карбоксилат анионы</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-emerald-400 font-bold mt-0.5">✓</span>
              <span><span className="text-emerald-300">RCOO⁻{cation}⁺</span> = Сабын молекуласы</span>
            </div>
          </div>
        </div>
      </div>

      {/* Soap molecule */}
      <div className="bg-slate-900/50 rounded-xl p-4">
        <div className="text-xs text-slate-400 mb-3 uppercase tracking-wide">Сабын молекуласының амфифильдік құрылымы</div>
        <div className="flex items-center gap-0 font-mono text-sm overflow-x-auto pb-1">
          <div className="flex items-center">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="flex items-center">
                <span className="text-amber-400 text-xs">C</span>
                {i < 9 && <span className="text-slate-600 text-xs">—</span>}
              </div>
            ))}
          </div>
          <span className="text-slate-500 text-xs mx-1">—</span>
          <span className="text-red-400 font-bold">COO⁻</span>
          <span className="text-slate-400 text-xs mx-1"> </span>
          <span className="text-blue-400 font-bold">{cation}⁺</span>
        </div>
        <div className="flex items-center gap-4 mt-2 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-12 h-2 bg-amber-500/60 rounded-full" />
            <span className="text-slate-400">Гидрофобты «құйрық» (май)</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-6 h-2 bg-blue-500/60 rounded-full" />
            <span className="text-slate-400">Гидрофильді «бас» (су)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
