import React, { useState } from 'react';
import { Mic, FileUp, Camera, ArrowUpRight } from 'lucide-react';
import { AI_MENTOR_MODES } from '../data/cssprepData';

export const AiMentorSection: React.FC = () => {
  const [selectedModeId, setSelectedModeId] = useState<string>(AI_MENTOR_MODES[0].id);

  const activeMode =
    AI_MENTOR_MODES.find((mode) => mode.id === selectedModeId) ?? AI_MENTOR_MODES[0];

  return (
    <section id="ai-mentor" className="bg-[#0F172A] py-14 sm:py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="text-xs font-bold uppercase tracking-wider text-blue-300">
            14-Mode Gemini AI CSS Mentor
          </div>
          <h2 className="mt-2 text-balance text-2xl sm:text-4xl font-extrabold text-white">
            One Dedicated AI Mentor. Fourteen Specialized Exam Modes.
          </h2>
          <p className="mt-3 text-[15px] sm:text-lg leading-relaxed text-slate-300">
            Switch cleanly from FPSC concept clarification and 7-point essay grading to viva voce
            cross-examination, PDF syllabus indexing, and handwritten outline analysis.
          </p>
        </div>

        {/* Mobile / Tablet Swipeable Mode Bar */}
        <div
          className="mt-7 flex lg:hidden overflow-x-auto no-scrollbar gap-2 border-b border-slate-800 pb-3"
          role="tablist"
          aria-label="14 AI CSS Mentor Modes"
        >
          {AI_MENTOR_MODES.map((mode) => {
            const isSelected = mode.id === selectedModeId;
            return (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedModeId(mode.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#1E40AF] text-white'
                    : 'bg-[#1E293B] text-slate-300 hover:text-white'
                }`}
              >
                {mode.name}
              </button>
            );
          })}
        </div>

        {/* Studio Workbench Layout */}
        <div className="mt-6 lg:mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Desktop 14-Mode Directory Rail */}
          <div
            className="hidden lg:grid lg:col-span-3 grid-cols-1 divide-y divide-slate-800 border border-slate-800 rounded-2xl bg-[#1E293B]/60 overflow-hidden"
            role="tablist"
            aria-label="14 AI CSS Mentor Modes"
          >
            {AI_MENTOR_MODES.map((mode) => {
              const isSelected = mode.id === selectedModeId;
              return (
                <button
                  key={mode.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedModeId(mode.id)}
                  className={`flex items-center justify-between px-4 py-2.5 text-left text-xs font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#1E40AF] text-white'
                      : 'text-slate-300 hover:bg-[#1E293B] hover:text-white'
                  }`}
                >
                  <span className="truncate">{mode.name}</span>
                  <span className="text-[11px] opacity-70 shrink-0 ml-2">
                    {isSelected ? 'Active' : ''}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Center Preview Pane (Flat Hairline Notebook) */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#1E293B] p-5 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-700/80 pb-4">
              <div>
                <div className="text-xs font-semibold text-blue-300">{activeMode.tag}</div>
                <h3 className="mt-0.5 text-xl sm:text-2xl font-extrabold text-white">
                  {activeMode.name}
                </h3>
                <p className="mt-0.5 text-sm text-slate-300">{activeMode.role}</p>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-300 shrink-0">
                <span className="inline-flex items-center gap-1">
                  <Mic className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                  Voice
                </span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span className="inline-flex items-center gap-1">
                  <FileUp className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                  PDF / Image
                </span>
              </div>
            </div>

            {/* Prompt Section */}
            <div className="py-5 border-b border-slate-700/80">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Aspirant Prompt
              </div>
              <p className="mt-1.5 text-sm font-medium leading-relaxed text-white">
                &ldquo;{activeMode.samplePrompt}&rdquo;
              </p>
            </div>

            {/* Response Section */}
            <div className="py-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#D4AF37]">
                  {activeMode.sampleOutputTitle}
                </span>
                <span className="text-[11px] font-medium text-emerald-400">
                  FPSC Syllabus Grounded
                </span>
              </div>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-200">
                {activeMode.sampleOutputBody.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>

            {/* Footer Metadata */}
            <div className="pt-4 border-t border-slate-700/80 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <Camera className="h-4 w-4 text-blue-300" aria-hidden="true" />
                Handwritten Outline OCR · 1-Click Save
              </span>
              <a
                href="#pricing"
                className="inline-flex items-center gap-1 font-semibold text-blue-300 hover:text-white transition-colors"
              >
                Compare AI Quotas
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Official AI Mentor Screenshot */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <div className="w-full max-w-[330px] sm:max-w-[360px] overflow-hidden rounded-2xl border border-slate-700 bg-[#1E293B] shadow-2xl">
              <img
                src="/assets/cssprep/cssprep-ai-mentor.png"
                alt="CSSPrep AI Mentor mobile screen with Ask AI, Study Tutor, Essay Coach, Voice Mock Interviews, and 1-click Save to Notes"
                className="w-full h-auto block"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
