"use client";

import { useState } from "react";
import BeakerAnimation from "./BeakerAnimation";
import ChemicalEquation from "./ChemicalEquation";
import MaterialsPanel from "./MaterialsPanel";
import ResearchQuiz from "./ResearchQuiz";
import StepPanel from "./StepPanel";

type TabId = "experiment" | "equation" | "quiz";

export default function SaponificationLab() {
  const [oilType, setOilType] = useState<string>("sunflower");
  const [alkaliType, setAlkaliType] = useState<string>("NaOH");
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<TabId>("experiment");

  // Beaker animation stage: 0=empty, 1=oil, 2=mixed, 3=heating, 4=salted
  const beakerStage = currentStep; // steps 1-4 map to stages 1-4

  const tabs: { id: TabId; label: string; icon: string }[] = [
    { id: "experiment", label: "Зерттеу", icon: "🧪" },
    { id: "equation", label: "Теңдеу", icon: "⚗️" },
    { id: "quiz", label: "Сұрақтар", icon: "🔬" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 text-white">
      {/* Header */}
      <header className="border-b border-slate-800/70 bg-slate-950/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600/20 border border-emerald-600/40 flex items-center justify-center text-xl">
                🧫
              </div>
              <div>
                <div className="text-xs text-emerald-400 font-semibold uppercase tracking-widest">
                  Этнохимиялық анықтамалық · Зертханалық жұмыс №2
                </div>
                <h1 className="text-white font-bold text-base sm:text-lg leading-tight">
                  Табиғи майлардан сабын алу
                </h1>
              </div>
            </div>
            <div className="sm:ml-auto text-xs text-slate-500 hidden sm:block">
              Сабындану реакциялары
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* Objective Banner */}
        <div className="bg-emerald-950/40 border border-emerald-800/40 rounded-2xl p-4 text-sm text-emerald-200">
          <span className="font-semibold text-emerald-400">Мақсаты: </span>
          Майлардың химиялық заты, сілтілік ортада триглицеридтердің гидролиздену процессін зерттеу
          және сабын алу технологиясын меңгеру.
        </div>

        {/* Tab navigation */}
        <div className="flex gap-1 p-1 bg-slate-800/60 rounded-xl w-fit">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-emerald-600 text-white shadow"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Experiment Tab */}
        {activeTab === "experiment" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Left: Materials */}
            <div className="lg:col-span-1">
              <MaterialsPanel
                oilType={oilType}
                alkaliType={alkaliType}
                onOilChange={setOilType}
                onAlkaliChange={setAlkaliType}
              />
            </div>

            {/* Center: Beaker */}
            <div className="lg:col-span-1 flex flex-col items-center justify-center bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6 gap-4">
              <div className="text-center mb-2">
                <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Виртуалды зертхана</div>
                <div className="text-slate-300 text-sm font-medium">
                  {currentStep === 1 && "Сілті ерітіндісін дайындау..."}
                  {currentStep === 2 && "Компоненттерді қосу..."}
                  {currentStep === 3 && "Су моншасында қыздыру..."}
                  {currentStep === 4 && "Тұздау — сабын бөлінуде..."}
                </div>
              </div>

              <BeakerAnimation
                stage={beakerStage}
                oilType={oilType}
                alkaliType={alkaliType}
              />

              {/* Progress bar */}
              <div className="w-full space-y-1.5 mt-2">
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Прогресс</span>
                  <span>{currentStep}/4 кезең</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full transition-all duration-700"
                    style={{ width: `${(currentStep / 4) * 100}%` }}
                  />
                </div>
              </div>

              {/* Result card */}
              {currentStep === 4 && (
                <div className="bg-emerald-900/30 border border-emerald-700/40 rounded-xl p-3 w-full text-center">
                  <div className="text-emerald-400 font-bold text-sm">
                    🎉 {alkaliType === "NaOH" ? "Қатты сабын алынды!" : "Суйық сабын алынды!"}
                  </div>
                  <div className="text-slate-400 text-xs mt-1">
                    {oilType === "sunflower" ? "Күнбағыс" : "Зайтун"} майынан
                    жасалған {alkaliType === "NaOH" ? "натрий" : "калий"} сабыны
                  </div>
                </div>
              )}
            </div>

            {/* Right: Steps */}
            <div className="lg:col-span-1">
              <div className="bg-slate-800/60 border border-slate-700 rounded-2xl p-5">
                <h3 className="text-emerald-400 font-bold text-lg flex items-center gap-2 mb-4">
                  <span className="text-2xl">📋</span>
                  Жұмыс барысы
                </h3>
                <StepPanel
                  currentStep={currentStep}
                  onStepChange={setCurrentStep}
                />
              </div>
            </div>
          </div>
        )}

        {/* Equation Tab */}
        {activeTab === "equation" && (
          <ChemicalEquation oilType={oilType} alkaliType={alkaliType} />
        )}

        {/* Quiz Tab */}
        {activeTab === "quiz" && (
          <div className="bg-slate-800/60 border border-slate-700 rounded-2xl p-5">
            <ResearchQuiz />
          </div>
        )}

        {/* Tools reference panel */}
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-5">
          <h3 className="text-slate-300 font-bold text-base flex items-center gap-2 mb-4">
            <span className="text-xl">🛠️</span>
            Қажетті құралдар мен материалдар
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { icon: "🫙", label: "Өсімдік майы", sub: "Күнбағыс / Зайтун, 30 мл" },
              { icon: "🧴", label: "NaOH / KOH", sub: "Сілті, 10 г" },
              { icon: "💧", label: "Этил спирті", sub: "96%, 10 мл" },
              { icon: "🥃", label: "Шыны стакан", sub: "200–300 мл" },
              { icon: "🥢", label: "Шыны таяқша", sub: "Араластыруға" },
              { icon: "🍲", label: "Су моншасы", sub: "70–80°C" },
              { icon: "🧂", label: "NaCl (ас тұзы)", sub: "Қаныққан ерітінді" },
              { icon: "🥽", label: "Қорғаныш", sub: "Көзілдірік + қолғап" },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-slate-900/50 rounded-xl p-3 text-center border border-slate-700/50"
              >
                <div className="text-2xl mb-1">{item.icon}</div>
                <div className="text-slate-300 text-xs font-medium">{item.label}</div>
                <div className="text-slate-500 text-xs mt-0.5">{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-800/50 mt-8 py-4 text-center text-xs text-slate-600">
        Этнохимиялық анықтамалық · Зертханалық жұмыс №2 · Виртуалды зертхана
      </footer>
    </div>
  );
}
