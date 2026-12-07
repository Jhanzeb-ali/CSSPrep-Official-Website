import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  PenTool,
  Newspaper,
  CalendarCheck,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  Bell,
  BellOff,
} from 'lucide-react';
import {
  ECOSYSTEM_TABS,
  COMPULSORY_SUBJECTS,
  OPTIONAL_GROUPS,
  MPT_BREAKDOWN,
  ESSAY_RUBRIC_DIMENSIONS,
  GRE_VOCAB_SAMPLES,
} from '../data/cssprepData';

const TAB_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  syllabus: BookOpen,
  mpt: Clock,
  'past-papers': FileText,
  essay: PenTool,
  'dawn-vocab': Newspaper,
  planner: CalendarCheck,
};

export const EcosystemSection: React.FC = () => {
  const [activeTabId, setActiveTabId] = useState<string>('syllabus');
  const [syllabusFilter, setSyllabusFilter] = useState<'compulsory' | 'optional'>('compulsory');
  const [vocabIndex, setVocabIndex] = useState<number>(0);
  const [vocabFlipped, setVocabFlipped] = useState<boolean>(false);
  const [studyCompletedToday, setStudyCompletedToday] = useState<boolean>(false);

  const activeTab = ECOSYSTEM_TABS.find((t) => t.id === activeTabId) ?? ECOSYSTEM_TABS[0];
  const currentVocab = GRE_VOCAB_SAMPLES[vocabIndex];

  const handleNextVocab = () => {
    setVocabFlipped(false);
    setVocabIndex((prev) => (prev + 1) % GRE_VOCAB_SAMPLES.length);
  };

  const handlePrevVocab = () => {
    setVocabFlipped(false);
    setVocabIndex((prev) => (prev - 1 + GRE_VOCAB_SAMPLES.length) % GRE_VOCAB_SAMPLES.length);
  };

  return (
    <section id="features" className="bg-white py-14 sm:py-20 border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="text-xs font-bold uppercase tracking-wider text-[#1E40AF]">
            Complete Study Ecosystem
          </div>
          <h2 className="mt-2 text-balance text-2xl sm:text-4xl font-extrabold text-[#0F172A]">
            Every FPSC CSS &amp; MPT Workflow Unified in One App
          </h2>
          <p className="mt-3 text-[15px] sm:text-lg leading-relaxed text-[#475569]">
            Explore how CSSPrep replaces scattered PDF folders, outdated guidebooks, and passive
            notes across six focused modules.
          </p>
        </div>

        {/* Responsive Tab Strip (Horizontal Scroll on Mobile, Clean Bar on Desktop) */}
        <div
          id="mpt-syllabus"
          role="tablist"
          aria-label="CSSPrep App Modules"
          className="mt-8 flex overflow-x-auto no-scrollbar border-b border-slate-200 gap-1 sm:gap-2"
        >
          {ECOSYSTEM_TABS.map((tab) => {
            const Icon = TAB_ICONS[tab.id] ?? BookOpen;
            const isActive = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTabId(tab.id)}
                className={`relative inline-flex items-center gap-2 px-3.5 sm:px-4 py-3 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 -mb-[1px] ${
                  isActive
                    ? 'border-[#1E40AF] text-[#1E40AF]'
                    : 'border-transparent text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Panel Content (Flat Architectural Layout) */}
        <div
          role="tabpanel"
          className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left Column: Narrative + Single-Level Interactive Surface */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                {activeTab.title}
              </h3>
              <p className="mt-2.5 text-[15px] sm:text-base leading-relaxed text-[#475569]">
                {activeTab.subtitle}
              </p>

              <ul className="mt-5 space-y-2.5">
                {activeTab.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#0F172A]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive Module Detail */}
            {activeTabId === 'syllabus' && (
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3.5">
                  <div className="text-sm font-bold text-[#0F172A]">
                    FPSC Scheme of Examination
                  </div>
                  <div className="inline-flex rounded-lg bg-white border border-slate-200 p-1 self-start sm:self-auto">
                    <button
                      type="button"
                      onClick={() => setSyllabusFilter('compulsory')}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        syllabusFilter === 'compulsory'
                          ? 'bg-[#1E40AF] text-white'
                          : 'text-[#475569] hover:text-[#0F172A]'
                      }`}
                    >
                      Compulsory (600)
                    </button>
                    <button
                      type="button"
                      onClick={() => setSyllabusFilter('optional')}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        syllabusFilter === 'optional'
                          ? 'bg-[#1E40AF] text-white'
                          : 'text-[#475569] hover:text-[#0F172A]'
                      }`}
                    >
                      Optional Groups (600)
                    </button>
                  </div>
                </div>

                {syllabusFilter === 'compulsory' ? (
                  <div className="mt-2 divide-y divide-slate-200/80">
                    {COMPULSORY_SUBJECTS.map((subj) => (
                      <div
                        key={subj.code}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-2.5 text-sm"
                      >
                        <div>
                          <span className="font-semibold text-[#0F172A]">{subj.name}</span>
                          <span className="ml-2 text-xs text-[#475569]">
                            {subj.code} · {subj.topics} Topics
                          </span>
                        </div>
                        <div className="flex items-center justify-between sm:justify-end gap-3 tabular-nums">
                          <span className="text-xs font-medium text-[#059669]">{subj.status}</span>
                          <span className="font-bold text-[#1E40AF]">{subj.marks} Marks</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="mt-2 divide-y divide-slate-200/80">
                    {OPTIONAL_GROUPS.map((grp) => (
                      <div key={grp.group} className="py-2.5">
                        <div className="flex items-center justify-between text-xs font-bold">
                          <span className="text-[#1E40AF]">{grp.group}</span>
                          <span className="text-[#475569] tabular-nums">{grp.marks}</span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                          {grp.subjects}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTabId === 'mpt' && (
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
                  <div className="text-sm font-bold text-[#0F172A]">
                    200-MCQ / 200-Minute FPSC MPT Blueprint
                  </div>
                  <span className="text-xs font-semibold text-[#059669]">
                    Pass: 66 / 200 · No Negative Marking
                  </span>
                </div>
                <div className="mt-2 divide-y divide-slate-200/80">
                  {MPT_BREAKDOWN.map((row) => (
                    <div
                      key={row.subject}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-2.5 text-sm"
                    >
                      <span className="font-medium text-[#0F172A]">{row.subject}</span>
                      <div className="flex items-center justify-between sm:justify-end gap-3 tabular-nums shrink-0">
                        <span className="text-xs text-[#475569]">{row.questions}</span>
                        <span className="font-bold text-[#1E40AF]">{row.marks} Marks</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-3 pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
                  <span>Solved Official Cycles Included:</span>
                  <span className="font-bold text-[#0F172A] tabular-nums">
                    MPT 2022 · 2023 · 2024 · 2025 · 2026
                  </span>
                </div>
              </div>
            )}

            {activeTabId === 'past-papers' && (
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-6">
                <div className="text-sm font-bold text-[#0F172A] border-b border-slate-200 pb-3">
                  Inside Every Solved CSS Written Question (2016–2026)
                </div>
                <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 text-sm">
                  {[
                    {
                      title: 'Structured Answer Outlines',
                      desc: 'Thesis, logical headings, sub-arguments, and critical synthesis tailored to FPSC standards.',
                    },
                    {
                      title: 'Examiner Report Commentary',
                      desc: 'Notes highlighting frequent candidate pitfalls and what separates 65+ scripts from average answers.',
                    },
                    {
                      title: 'Case Studies & Evidence',
                      desc: 'Verified SBP, PBS, World Bank, and constitutional references ready to cite in exams.',
                    },
                    {
                      title: 'Offline A4 PDF Export',
                      desc: 'Download clean, distraction-free revision dossiers for offline reading anywhere.',
                    },
                  ].map((item) => (
                    <div key={item.title} className="border-t border-slate-200 pt-3">
                      <dt className="font-bold text-[#0F172A]">{item.title}</dt>
                      <dd className="mt-1 text-xs leading-relaxed text-[#475569]">{item.desc}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {activeTabId === 'essay' && (
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                  <div className="text-sm font-bold text-[#0F172A]">
                    7-Dimension AI Essay Rubric Preview
                  </div>
                  <span className="text-xs font-bold text-[#059669] tabular-nums">
                    Sample Band: 79 / 100
                  </span>
                </div>
                <div className="mt-2 divide-y divide-slate-200/80">
                  {ESSAY_RUBRIC_DIMENSIONS.map((dim) => (
                    <div
                      key={dim.name}
                      className="flex items-center justify-between gap-3 py-2.5 text-xs sm:text-sm"
                    >
                      <span className="font-medium text-[#0F172A]">{dim.name}</span>
                      <div className="flex items-center gap-3 tabular-nums shrink-0">
                        <span className="text-[#475569]">{dim.weight}</span>
                        <span className="font-bold text-[#1E40AF]">{dim.score}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTabId === 'dawn-vocab' && (
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-6">
                <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-3">
                  <div className="text-sm font-bold text-[#0F172A]">
                    GRE Vocabulary Flip-Card
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrevVocab}
                      aria-label="Previous GRE word"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <span className="text-xs font-semibold text-[#475569] tabular-nums">
                      {vocabIndex + 1} / {GRE_VOCAB_SAMPLES.length}
                    </span>
                    <button
                      type="button"
                      onClick={handleNextVocab}
                      aria-label="Next GRE word"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setVocabFlipped((prev) => !prev)}
                  className="mt-4 w-full text-left rounded-xl border border-[#1E40AF]/25 bg-white p-4 sm:p-5 transition-colors hover:border-[#1E40AF]/50 cursor-pointer"
                >
                  {!vocabFlipped ? (
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <div className="text-xs font-semibold text-[#1E40AF]">
                          {currentVocab.partOfSpeech} · {currentVocab.pronunciation}
                        </div>
                        <div className="mt-1 text-xl sm:text-2xl font-extrabold text-[#0F172A]">
                          {currentVocab.word}
                        </div>
                        <div className="mt-2 text-xs font-medium text-[#475569]">
                          Tap card to flip for CSS Essay usage &amp; synonyms
                        </div>
                      </div>
                      <RotateCw className="h-5 w-5 text-[#1E40AF] shrink-0" aria-hidden="true" />
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-base font-extrabold text-[#0F172A]">
                          {currentVocab.word}
                        </span>
                        <span className="text-xs font-semibold text-[#1E40AF] inline-flex items-center gap-1">
                          <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                          Flip Back
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-[#0F172A]">{currentVocab.meaning}</p>
                      <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                        <strong className="text-[#0F172A]">CSS Usage:</strong>{' '}
                        {currentVocab.cssExample}
                      </p>
                      <p className="mt-2 text-xs text-[#059669] font-semibold">
                        Synonyms: {currentVocab.synonyms}
                      </p>
                    </div>
                  )}
                </button>
              </div>
            )}

            {activeTabId === 'planner' && (
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3.5">
                  <div>
                    <div className="text-sm font-bold text-[#0F172A]">
                      PKT Timezone Streak Protection
                    </div>
                    <div className="text-xs text-[#475569]">
                      3 smart checkpoints stay silent once daily study is completed
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStudyCompletedToday((prev) => !prev)}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      studyCompletedToday
                        ? 'bg-[#ECFDF5] text-[#059669] border border-[#059669]/30'
                        : 'bg-white text-[#0F172A] border border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {studyCompletedToday ? (
                      <>
                        <BellOff className="h-3.5 w-3.5" aria-hidden="true" />
                        Daily Target Done (Silenced)
                      </>
                    ) : (
                      <>
                        <Bell className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
                        Test Daily Target Done
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
                  {[
                    {
                      time: '8:00 PM PKT',
                      label: 'Evening Check-In',
                      note: 'Gentle prompt to finish remaining syllabus block.',
                    },
                    {
                      time: '11:00 PM PKT',
                      label: '1-Hour Warning',
                      note: 'Protects your active streak before midnight PKT.',
                    },
                    {
                      time: '11:50 PM PKT',
                      label: '10-Minute Alert',
                      note: 'Quick 10-MCQ sprint saves your streak in time.',
                    },
                  ].map((cp, idx) => (
                    <div
                      key={cp.time}
                      className={`py-3 sm:py-1 ${
                        idx === 0
                          ? 'sm:pr-4'
                          : idx === 1
                            ? 'sm:px-4'
                            : 'sm:pl-4'
                      } ${studyCompletedToday ? 'opacity-65' : ''}`}
                    >
                      <div className="font-mono text-xs font-bold text-[#1E40AF] tabular-nums">
                        {cp.time}
                      </div>
                      <div className="mt-1 text-sm font-bold text-[#0F172A]">{cp.label}</div>
                      <p className="mt-1 text-xs text-[#475569]">
                        {studyCompletedToday
                          ? 'Silenced automatically — today’s target logged.'
                          : cp.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Official App Screenshot */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full max-w-[330px] sm:max-w-[380px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">
              <img
                src={activeTab.screenshot}
                alt={activeTab.screenshotAlt}
                className="w-full h-auto block"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="mt-3 text-center text-xs font-medium text-[#475569]">
              Actual CSSPrep Android screen · {activeTab.label}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
