import {
  alphabetGuidance,
  coreVocabulary,
  essentialPhrases,
  grammarRoadmap,
  studyPhases,
  weeklyPlan,
  pronunciationRules,
} from "@/data/plan";
import { DownloadButton } from "@/components/DownloadButton";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white">
      <main className="mx-auto flex max-w-6xl flex-col gap-12 px-6 pb-20 pt-16 lg:px-10">
        <header className="flex flex-col gap-6 rounded-3xl bg-slate-900/60 p-8 shadow-xl ring-1 ring-white/5 backdrop-blur lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-blue-300">
              12-недельная программа
            </p>
            <h1 className="mt-3 text-3xl font-semibold leading-tight text-white md:text-4xl">
              Интенсивный план изучения английского до уровня B2 для работы в
              строительстве и на складе в Великобритании
            </h1>
            <p className="mt-4 text-lg text-slate-200">
              Следуйте структуре: от алфавита и звуков к уверенной речи на
              стройке, складах и при взаимодействии с британскими коллегами. План
              рассчитан на 3 месяца ежедневной практики (90–120 минут в день).
            </p>
          </div>
          <DownloadButton />
        </header>

        <section className="grid gap-6 lg:grid-cols-4">
          {studyPhases.map((phase) => (
            <article
              key={phase.title}
              className="flex flex-col justify-between rounded-3xl border border-white/10 bg-slate-900/40 p-6 shadow-lg"
            >
              <div>
                <p className="text-sm font-medium text-blue-300">{phase.duration}</p>
                <h2 className="mt-2 text-xl font-semibold">{phase.title}</h2>
                <ul className="mt-4 flex flex-col gap-2 text-sm text-slate-200">
                  {phase.focus.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-blue-300">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 rounded-2xl bg-slate-800/50 p-4">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-blue-200">
                  Компетенции
                </h3>
                <ul className="mt-3 flex flex-col gap-2 text-sm text-slate-200">
                  {phase.competencies.map((competency) => (
                    <li key={competency} className="flex gap-2">
                      <span className="text-blue-300">▹</span>
                      <span>{competency}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>

        <section className="rounded-3xl border border-white/10 bg-slate-900/50 p-8 shadow-xl">
          <h2 className="text-2xl font-semibold text-white">
            {alphabetGuidance.title}
          </h2>
          <p className="mt-4 text-slate-200">{alphabetGuidance.description}</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {alphabetGuidance.letters.map((letter) => (
              <article
                key={letter.letter}
                className="rounded-2xl border border-white/5 bg-slate-800/60 p-4"
              >
                <h3 className="text-lg font-semibold text-blue-200">{letter.letter}</h3>
                <p className="mt-2 text-sm text-slate-100">{letter.sound}</p>
                <p className="mt-2 text-sm text-slate-300">{letter.tips}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-slate-900/50 p-8 shadow-xl">
          <h2 className="text-2xl font-semibold text-white">
            Правила произношения для точной речи
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {pronunciationRules.map((rule) => (
              <li
                key={rule}
                className="rounded-2xl border border-white/5 bg-slate-800/60 p-4 text-sm text-slate-100"
              >
                {rule}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-3xl border border-white/10 bg-slate-900/50 p-8 shadow-xl">
          <h2 className="text-2xl font-semibold text-white">
            Грамматический маршрут к уровню B2
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {grammarRoadmap.map((stage) => (
              <article
                key={stage.stage}
                className="rounded-2xl border border-white/5 bg-slate-800/60 p-5"
              >
                <h3 className="text-lg font-semibold text-blue-200">{stage.stage}</h3>
                <ul className="mt-3 flex flex-col gap-2 text-sm text-slate-100">
                  {stage.topics.map((topic) => (
                    <li key={topic} className="flex gap-2">
                      <span className="text-blue-300">◆</span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-slate-900/50 p-8 shadow-xl">
          <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-white">Недельный план</h2>
              <p className="mt-2 text-slate-200">
                Каждая неделя сочетает навыки говорения, слушания, чтения и письма с
                акцентом на профессиональные ситуации.
              </p>
            </div>
          </header>
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            {weeklyPlan.map((week) => (
              <article
                key={week.week}
                className="rounded-2xl border border-white/5 bg-slate-800/60 p-5"
              >
                <p className="text-sm font-medium uppercase tracking-wide text-blue-200">
                  Неделя {week.week}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-white">Цели</h3>
                <ul className="mt-2 flex flex-col gap-2 text-sm text-slate-100">
                  {week.objectives.map((objective) => (
                    <li key={objective} className="flex gap-2">
                      <span className="text-blue-300">•</span>
                      <span>{objective}</span>
                    </li>
                  ))}
                </ul>
                <h3 className="mt-4 text-lg font-semibold text-white">Практика</h3>
                <ul className="mt-2 flex flex-col gap-2 text-sm text-slate-100">
                  {week.practice.map((activity) => (
                    <li key={activity} className="flex gap-2">
                      <span className="text-blue-300">→</span>
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 rounded-xl border border-blue-300/30 bg-blue-500/10 p-3 text-sm text-slate-100">
                  <span className="font-semibold text-blue-200">Контроль:</span>{" "}
                  {week.assessment}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border border-white/10 bg-slate-900/50 p-8 shadow-xl">
            <h2 className="text-2xl font-semibold text-white">
              20 ключевых слов с переводом
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
              {coreVocabulary.map(({ word, translation }) => (
                <li
                  key={word}
                  className="flex flex-col rounded-2xl border border-white/5 bg-slate-800/60 p-3"
                >
                  <span className="text-lg font-semibold text-blue-200">{word}</span>
                  <span className="text-slate-100">{translation}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-3xl border border-white/10 bg-slate-900/50 p-8 shadow-xl">
            <h2 className="text-2xl font-semibold text-white">
              10 необходимых фраз
            </h2>
            <ul className="mt-4 flex flex-col gap-3 text-sm">
              {essentialPhrases.map(({ phrase, translation }) => (
                <li
                  key={phrase}
                  className="rounded-2xl border border-white/5 bg-slate-800/60 p-3"
                >
                  <p className="text-base font-semibold text-blue-200">{phrase}</p>
                  <p className="mt-1 text-slate-100">{translation}</p>
                </li>
              ))}
            </ul>
          </article>
        </section>

        <footer className="rounded-3xl border border-blue-300/20 bg-blue-500/10 p-8 text-sm text-blue-50 shadow-inner">
          <h2 className="text-lg font-semibold text-blue-200">
            Стратегия успеха
          </h2>
          <ul className="mt-3 grid gap-3 md:grid-cols-2">
            <li>
              <span className="font-semibold">Режим:</span> 5 дней в неделю по 90–120
              минут + повторение в выходные.
            </li>
            <li>
              <span className="font-semibold">Ресурсы:</span> BBC Learning English,
              British Council, Real English Conversations (A2-B2), YouTube-канал
              WorkSafeBC.
            </li>
            <li>
              <span className="font-semibold">Контроль:</span> еженедельные
              самотесты, запись голоса, чтение вслух, проверка учителем или
              наставником.
            </li>
            <li>
              <span className="font-semibold">Наставник:</span> найдите носителя или
              коллегу для еженедельной 30-минутной speaking-сессии.
            </li>
          </ul>
        </footer>
      </main>
    </div>
  );
}

