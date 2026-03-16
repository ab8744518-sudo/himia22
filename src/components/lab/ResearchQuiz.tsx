"use client";

import { useState } from "react";

const questions = [
  {
    id: 1,
    question: "Сабындану реакциясы дегеніміз не?",
    hint: "Майдың (триглицеридтің) сілтімен әрекеттесуін ойлаңыз...",
    answer:
      "Май (триглицерид) сілтімен (NaOH немесе KOH) әрекеттесіп, май қышқылдарының тұздары (сабын) мен глицеринге ыдырайды. Бұл процесс «сабындану» немесе saponification деп аталады.",
    keyword: "триглицерид",
  },
  {
    id: 2,
    question: "Неге сабын алу үшін спирт (этанол) қолданамыз?",
    hint: "Май мен сілті судағы ерігіштігін ойлаңыз...",
    answer:
      "Май (полярлы емес) мен сілті ерітіндісі (полярлы) бір-бірінде ерімейді — екі фаза түзіледі. Этанол екеуімен де ерігіштіктен, ортақ еріткіш ретінде екі фазаны біріктіреді, реакция жылдамдатады және толық жүруіне мүмкіндік береді.",
    keyword: "еріткіш",
  },
  {
    id: 3,
    question: "Неге тұз (NaCl) қосқанда сабын бөлініп шығады?",
    hint: "«Тұздау әсері» немесе salting-out эффектісін ойлаңыз...",
    answer:
      "«Тұздау әсері» (salting-out): NaCl қосылғанда Na⁺ және Cl⁻ иондары су молекулаларын өздеріне тартады. Сабынның судағы ерігіштігі күрт төмендейді де, сабын молекулалары бір-бірімен жиналып, сұйықтықтың бетіне қалқып шығады.",
    keyword: "тұздау",
  },
];

interface QuizAnswer {
  questionId: number;
  userAnswer: string;
  revealed: boolean;
}

export default function ResearchQuiz() {
  const [answers, setAnswers] = useState<QuizAnswer[]>(
    questions.map((q) => ({ questionId: q.id, userAnswer: "", revealed: false }))
  );
  const [showHints, setShowHints] = useState<number[]>([]);
  const [score, setScore] = useState<number | null>(null);

  const updateAnswer = (questionId: number, value: string) => {
    setAnswers((prev) =>
      prev.map((a) => (a.questionId === questionId ? { ...a, userAnswer: value } : a))
    );
    setScore(null);
  };

  const revealAnswer = (questionId: number) => {
    setAnswers((prev) =>
      prev.map((a) => (a.questionId === questionId ? { ...a, revealed: true } : a))
    );
  };

  const toggleHint = (questionId: number) => {
    setShowHints((prev) =>
      prev.includes(questionId) ? prev.filter((id) => id !== questionId) : [...prev, questionId]
    );
  };

  const checkAnswers = () => {
    let correct = 0;
    answers.forEach((ans) => {
      const q = questions.find((q) => q.id === ans.questionId);
      if (q && ans.userAnswer.toLowerCase().includes(q.keyword)) correct++;
    });
    setScore(correct);
  };

  const allAnswered = answers.every((a) => a.userAnswer.trim().length > 5);

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3 mb-2">
        <span className="text-2xl">🔬</span>
        <h3 className="text-emerald-400 font-bold text-lg">Зерттеу сұрақтары</h3>
      </div>

      {questions.map((q) => {
        const answer = answers.find((a) => a.questionId === q.id)!;
        const hintVisible = showHints.includes(q.id);
        return (
          <div
            key={q.id}
            className="bg-slate-800/60 border border-slate-700 rounded-2xl p-5 space-y-3"
          >
            <div className="flex items-start gap-3">
              <span className="w-8 h-8 rounded-full bg-emerald-600/30 border border-emerald-600/50 flex items-center justify-center text-emerald-400 font-bold text-sm flex-shrink-0">
                {q.id}
              </span>
              <p className="text-slate-200 font-medium leading-relaxed">{q.question}</p>
            </div>

            <textarea
              className="w-full bg-slate-900/70 border border-slate-600 rounded-xl px-4 py-3 text-slate-300 text-sm resize-none focus:outline-none focus:border-emerald-500 transition-colors placeholder:text-slate-600"
              rows={3}
              placeholder="Жауабыңызды осында жазыңыз..."
              value={answer.userAnswer}
              onChange={(e) => updateAnswer(q.id, e.target.value)}
            />

            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => toggleHint(q.id)}
                className="text-xs px-3 py-1.5 rounded-lg border border-yellow-600/40 text-yellow-400 hover:bg-yellow-600/10 transition-colors"
              >
                {hintVisible ? "Кеңесті жасыру" : "💡 Кеңес алу"}
              </button>
              <button
                onClick={() => revealAnswer(q.id)}
                className="text-xs px-3 py-1.5 rounded-lg border border-blue-600/40 text-blue-400 hover:bg-blue-600/10 transition-colors"
              >
                📖 Жауабын көру
              </button>
            </div>

            {hintVisible && (
              <div className="bg-yellow-950/30 border border-yellow-700/30 rounded-lg px-4 py-2 text-yellow-300 text-sm flex gap-2">
                <span>💡</span>
                <span>{q.hint}</span>
              </div>
            )}

            {answer.revealed && (
              <div className="bg-emerald-950/40 border border-emerald-700/30 rounded-lg px-4 py-3 space-y-1">
                <div className="text-emerald-400 text-xs font-bold uppercase tracking-wide">Толық жауап:</div>
                <p className="text-slate-300 text-sm leading-relaxed">{q.answer}</p>
              </div>
            )}
          </div>
        );
      })}

      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <button
          onClick={checkAnswers}
          disabled={!allAnswered}
          className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-700 disabled:text-slate-500 text-white rounded-xl font-medium text-sm transition-colors"
        >
          ✅ Жауаптарды тексеру
        </button>

        {score !== null && (
          <div
            className={`px-4 py-2 rounded-xl text-sm font-medium ${
              score === 3
                ? "bg-emerald-900/50 border border-emerald-600/50 text-emerald-300"
                : score === 2
                ? "bg-blue-900/50 border border-blue-600/50 text-blue-300"
                : "bg-orange-900/50 border border-orange-600/50 text-orange-300"
            }`}
          >
            {score === 3 && "🏆 Керемет! 3/3 — барлық тірек сөздер табылды!"}
            {score === 2 && "👍 Жақсы! 2/3 — жетік болды!"}
            {score <= 1 && `📚 ${score}/3 — тағы да оқып шығыңыз`}
          </div>
        )}
      </div>
    </div>
  );
}
