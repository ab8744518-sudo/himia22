"use client";

interface Step {
  id: number;
  title: string;
  description: string;
  details: string[];
  note?: string;
  color: string;
  icon: string;
}

const STEPS: Step[] = [
  {
    id: 1,
    title: "Сілті ерітіндісін дайындау",
    description: "10 г NaOH-ті 20 мл тазартылған суда ерітіңіз.",
    details: [
      "Пластмасса немесе шыны ыдысқа 20 мл суық тазартылған су алыңыз.",
      "NaOH гранулаларын ақырын-ақырын суға қосыңыз (керісінше емес!).",
      "Шыны таяқшамен үздіксіз араластырыңыз.",
      "Ерітінді қатты жылынады — бұл экзотермиялық реакция.",
      "Ерітіндіні бөлме температурасына дейін суытыңыз.",
    ],
    note: "⚠️ NaOH — күшті сілті! Терімен тікелей жанасуынан сақтаныңыз.",
    color: "blue",
    icon: "🧊",
  },
  {
    id: 2,
    title: "Гидролиз реакциясы — қосу",
    description: "Майды, спиртті және сілтіні мұқият біріктіру.",
    details: [
      "Шыны стаканға 30 мл өсімдік майын құйыңыз.",
      "10 мл этил спиртін (96%) майға қосыңыз.",
      "Май–спирт қоспасын жақсылап араластырыңыз.",
      "Суыған NaOH ерітіндісін ақырын-ақырын, тамшылатып қосыңыз.",
      "Шыны таяқшамен үздіксіз, 5–10 минут бойы араластырыңыз.",
    ],
    note: "💡 Этанол екі полярлы емес (май) және полярлы (сілті) заттарды біріктіретін ортақ еріткіш.",
    color: "purple",
    icon: "🫗",
  },
  {
    id: 3,
    title: "Су моншасында қыздыру",
    description: "30–40 минут баяу қыздыру арқылы реакцияны аяқтау.",
    details: [
      "Үлкен ыдысқа 70–80°C ыстық су толтырыңыз (су моншасы).",
      "Реакция қоспасы бар стаканды су моншасына қойыңыз.",
      "30–40 минут бойы баяу қыздырыңыз.",
      "Мезгіл-мезгіл таяқшамен араластырып тұрыңыз.",
      "Қоспа біркелкі, тұтқыр консистенцияға дейін жеткізіңіз.",
    ],
    note: "⚠️ Тікелей отта қыздырмаңыз — этанол өртенуі мүмкін!",
    color: "orange",
    icon: "🔥",
  },
  {
    id: 4,
    title: "Тұздау (Salting-out)",
    description: "NaCl ерітіндісімен сабынды бөліп алу.",
    details: [
      "Қаныққан ас тұзы ерітіндісін (NaCl + су) дайындаңыз.",
      "Реакция аяқталған қоспаға NaCl ерітіндісін қосыңыз.",
      "Араластырыңыз — сабын сұйықтық бетіне қалқып шығады.",
      "Бетіндегі сабынды жинап, қалыпқа құйыңыз.",
      "Суытып, кептіріңіз.",
    ],
    note: "💡 Тұздау — Na⁺ иондары судың сабынды ерітетін мүмкіндігін төмендетеді.",
    color: "emerald",
    icon: "🧂",
  },
];

interface StepPanelProps {
  currentStep: number;
  onStepChange: (step: number) => void;
}

export default function StepPanel({ currentStep, onStepChange }: StepPanelProps) {
  const step = STEPS[currentStep - 1];

  const colorMap: Record<string, { border: string; bg: string; text: string; badge: string; dot: string }> = {
    blue: {
      border: "border-blue-600/50",
      bg: "bg-blue-900/20",
      text: "text-blue-300",
      badge: "bg-blue-600/30 text-blue-300",
      dot: "bg-blue-500",
    },
    purple: {
      border: "border-purple-600/50",
      bg: "bg-purple-900/20",
      text: "text-purple-300",
      badge: "bg-purple-600/30 text-purple-300",
      dot: "bg-purple-500",
    },
    orange: {
      border: "border-orange-600/50",
      bg: "bg-orange-900/20",
      text: "text-orange-300",
      badge: "bg-orange-600/30 text-orange-300",
      dot: "bg-orange-500",
    },
    emerald: {
      border: "border-emerald-600/50",
      bg: "bg-emerald-900/20",
      text: "text-emerald-300",
      badge: "bg-emerald-600/30 text-emerald-300",
      dot: "bg-emerald-500",
    },
  };

  const c = colorMap[step.color];

  return (
    <div className="space-y-4">
      {/* Step tabs */}
      <div className="flex gap-1.5 flex-wrap">
        {STEPS.map((s) => (
          <button
            key={s.id}
            onClick={() => onStepChange(s.id)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all border ${
              currentStep === s.id
                ? `${colorMap[s.color].badge} ${colorMap[s.color].border}`
                : "bg-slate-800/60 border-slate-700 text-slate-400 hover:border-slate-600"
            }`}
          >
            {s.icon} {s.id}-кезең
          </button>
        ))}
      </div>

      {/* Active step card */}
      <div className={`rounded-2xl border ${c.border} ${c.bg} p-5 space-y-4`}>
        <div className="flex items-start gap-3">
          <span className="text-3xl">{step.icon}</span>
          <div>
            <div className={`text-xs font-bold uppercase tracking-wider ${c.text} mb-1`}>
              {step.id}-кезең
            </div>
            <h4 className="text-white font-bold text-base">{step.title}</h4>
            <p className="text-slate-300 text-sm mt-1">{step.description}</p>
          </div>
        </div>

        <ol className="space-y-2">
          {step.details.map((detail, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
              <span
                className={`w-5 h-5 rounded-full ${c.dot} text-white text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-bold`}
              >
                {i + 1}
              </span>
              {detail}
            </li>
          ))}
        </ol>

        {step.note && (
          <div
            className={`rounded-xl px-4 py-3 text-sm ${c.bg} border ${c.border} ${c.text}`}
          >
            {step.note}
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex gap-2">
        <button
          onClick={() => onStepChange(Math.max(1, currentStep - 1))}
          disabled={currentStep === 1}
          className="flex-1 py-2 rounded-xl border border-slate-700 text-slate-400 hover:border-slate-600 disabled:opacity-40 text-sm transition-colors"
        >
          ← Алдыңғы
        </button>
        <button
          onClick={() => onStepChange(Math.min(4, currentStep + 1))}
          disabled={currentStep === 4}
          className="flex-1 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 disabled:opacity-40 text-white text-sm font-medium transition-colors"
        >
          Келесі →
        </button>
      </div>
    </div>
  );
}
