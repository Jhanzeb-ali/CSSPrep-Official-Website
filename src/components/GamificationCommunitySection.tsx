import React, { useState } from 'react';
import { Trophy, Award, Swords, Users } from 'lucide-react';
import { RANK_MILESTONES, ACHIEVEMENT_BADGES } from '../data/cssprepData';

export const GamificationCommunitySection: React.FC = () => {
  const [selectedRankIndex, setSelectedRankIndex] = useState<number>(3);
  const activeRank = RANK_MILESTONES[selectedRankIndex];

  return (
    <section className="bg-[#F8FAFC] py-14 sm:py-20 border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div className="text-xs font-bold uppercase tracking-wider text-[#059669]">
              Consistency &amp; Peer Momentum
            </div>
            <h2 className="mt-2 text-balance text-2xl sm:text-4xl font-extrabold text-[#0F172A]">
              Turn Months of Solo Prep Into Measurable Daily Momentum
            </h2>
            <p className="mt-3 text-[15px] sm:text-lg leading-relaxed text-[#475569]">
              Earn XP for solved MCQs, evaluated essays, focus minutes, and daily study goals—capped
              at 300 XP per day for fair national competition—and study alongside dedicated CSS
              aspirants nationwide.
            </p>

            {/* 50 Rank Progression Surface */}
            <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-[#D97706]" aria-hidden="true" />
                  <h3 className="text-base font-bold text-[#0F172A]">
                    50 CSP Rank Levels (0 to 65,500 XP)
                  </h3>
                </div>
                <span className="text-xs font-semibold text-[#1E40AF]">
                  300 XP Daily Cap
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
                {RANK_MILESTONES.map((rank, index) => {
                  const isActive = index === selectedRankIndex;
                  return (
                    <button
                      key={rank.title}
                      type="button"
                      onClick={() => setSelectedRankIndex(index)}
                      className={`rounded-xl border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#1E40AF] bg-[#EFF6FF]'
                          : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-300'
                      }`}
                    >
                      <div className="text-[11px] font-bold text-[#1E40AF] tabular-nums">
                        {rank.level}
                      </div>
                      <div className="mt-0.5 text-xs sm:text-sm font-extrabold text-[#0F172A]">
                        {rank.title}
                      </div>
                      <div className="mt-0.5 text-[11px] font-medium text-[#475569] tabular-nums">
                        {rank.xp}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl bg-[#0F172A] px-4 py-3 text-sm text-white">
                <div>
                  <span className="font-bold text-amber-400">{activeRank.title}</span>
                  <span className="mx-2 text-slate-500">·</span>
                  <span className="text-slate-200">{activeRank.perk}</span>
                </div>
                <span className="font-mono text-xs font-bold text-emerald-400 tabular-nums shrink-0">
                  {activeRank.xp}
                </span>
              </div>
            </div>

            {/* Badges + Duels + Community Rooms (Clean Editorial Grid) */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
                  <Award className="h-5 w-5 text-[#1E40AF]" aria-hidden="true" />
                  <h3 className="text-base font-bold text-[#0F172A]">
                    19 Achievement Badges
                  </h3>
                </div>
                <div className="mt-3 divide-y divide-slate-100 text-xs">
                  {ACHIEVEMENT_BADGES.slice(0, 6).map((badge) => (
                    <div key={badge.name} className="flex items-center justify-between py-2 gap-2">
                      <span className="font-bold text-[#0F172A]">{badge.name}</span>
                      <span className="text-[#475569] text-right">{badge.criterion}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col justify-between divide-y divide-slate-100">
                <div className="pb-4">
                  <div className="flex items-center gap-2">
                    <Swords className="h-5 w-5 text-[#D97706]" aria-hidden="true" />
                    <h3 className="text-base font-bold text-[#0F172A]">
                      Live 1v1 MCQ Duels &amp; Leaderboard
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    Challenge fellow aspirants head-to-head in timed 1v1 MCQ sprints and track your
                    standing across Pakistan.
                  </p>
                </div>

                <div className="pt-4">
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-[#059669]" aria-hidden="true" />
                    <h3 className="text-base font-bold text-[#0F172A]">
                      Subject Study Rooms &amp; Scholar Badges
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    Join moderated Compulsory &amp; Optional discussion rooms, share verified notes,
                    and earn Basic Scholar, Premium Officer, or CSS Elite badges.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Official Community Screenshot */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full max-w-[330px] sm:max-w-[390px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
              <img
                src="/assets/cssprep/cssprep-community.png"
                alt="CSSPrep Community screen showing Compulsory Subject Rooms for General CSS Discussion, English Essay, English Precis, and General Science & Ability"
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
