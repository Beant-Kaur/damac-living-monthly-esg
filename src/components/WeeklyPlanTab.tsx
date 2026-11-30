"use client";

import { useEffect, useState } from "react";
import {
  BarChart3,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  FileText,
  Gamepad2,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import {
  WEEK1_VIDEO_STEPS,
  WEEK2_QUIZ_QUESTIONS,
  WEEK3_DIGEST_CARDS,
  WEEK4_SURVEY_QUESTIONS,
  WEEKLY_OVERVIEW,
} from "@/data/proposal-data";
import type { WeekNumber } from "@/types/proposal";

interface WeeklyPlanTabProps {
  activeWeek: WeekNumber;
  onSelectWeek: (week: WeekNumber) => void;
}

export function WeeklyPlanTab({
  activeWeek,
  onSelectWeek,
}: WeeklyPlanTabProps) {
  // Week 1 state: Educational Video guide steps
  const [videoStepIdx, setVideoStepIdx] = useState(0);
  const [videoPlaying, setVideoPlaying] = useState(false);

  useEffect(() => {
    if (activeWeek !== 1 || !videoPlaying) return;
    const timer = window.setInterval(() => {
      setVideoStepIdx((prev) => (prev + 1) % WEEK1_VIDEO_STEPS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [activeWeek, videoPlaying]);

  // Week 2 state: Smart Cooling & Energy Challenge trivia
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizSelected, setQuizSelected] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  // Week 3 state: UAE Sustainability Digest card focus
  const [digestIdx, setDigestIdx] = useState(0);

  // Week 4 state: Green Community & Commute Pulse survey
  const [pollAnswers, setPollAnswers] = useState<{
    carpool: string | null;
    ev: string | null;
    events: string | null;
  }>({
    carpool: null,
    ev: null,
    events: null,
  });
  const [pollSubmitted, setPollSubmitted] = useState(false);

  const activeWeekMeta =
    WEEKLY_OVERVIEW.find((w) => w.week === activeWeek) ?? WEEKLY_OVERVIEW[0];

  const getWeekIcon = (week: WeekNumber) => {
    switch (week) {
      case 1:
        return Clapperboard;
      case 2:
        return Gamepad2;
      case 3:
        return FileText;
      case 4:
        return BarChart3;
    }
  };

  // Week 2 helpers
  const currentQuestion = WEEK2_QUIZ_QUESTIONS[quizIdx];
  const handleSelectQuizOption = (optionId: string) => {
    if (quizSelected !== null) return;
    setQuizSelected(optionId);
    if (optionId === currentQuestion.correctId) {
      setQuizScore((prev) => prev + 1);
    }
  };

  const handleNextQuizQuestion = () => {
    if (quizIdx + 1 < WEEK2_QUIZ_QUESTIONS.length) {
      setQuizIdx((prev) => prev + 1);
      setQuizSelected(null);
    } else {
      setQuizDone(true);
    }
  };

  const handleRestartQuiz = () => {
    setQuizIdx(0);
    setQuizSelected(null);
    setQuizScore(0);
    setQuizDone(false);
  };

  // Week 4 helpers
  const pollCount =
    (pollAnswers.carpool ? 1 : 0) +
    (pollAnswers.ev ? 1 : 0) +
    (pollAnswers.events ? 1 : 0);

  return (
    <div className="space-y-6 animate-view-in">
      {/* Header */}
      <div>
        <h1 className="text-[20px] md:text-[24px] font-bold tracking-[-0.02em] text-[#121417]">
          Monthly Content Plan (Week 1 to Week 4)
        </h1>
        <p className="mt-1 text-[13.5px] text-[#525C6B]">
          Each week introduces one simple resident touchpoint inside the DAMAC
          Living App. Click any week below to preview and try it.
        </p>
      </div>

      {/* Week 1 - Week 4 Selector Cards */}
      <div
        role="tablist"
        aria-label="Select week"
        className="grid grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {WEEKLY_OVERVIEW.map((item) => {
          const selected = item.week === activeWeek;
          const Icon = getWeekIcon(item.week);
          return (
            <button
              key={item.week}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => onSelectWeek(item.week)}
              className={`rounded-2xl border p-4 text-left transition-colors active:scale-[0.99] flex flex-col gap-2.5 ${
                selected
                  ? "bg-[#121417] border-[#121417] text-white shadow-[0_10px_24px_-10px_rgba(18,20,23,0.45)]"
                  : "bg-white border-[#E5E7EB] text-[#121417] hover:border-[#10B981]/60"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    selected
                      ? "bg-[#10B981] text-[#052E22]"
                      : "bg-[#ECFDF5] text-[#065F46]"
                  }`}
                >
                  {item.weekLabel}
                </span>
                <Icon
                  className={`w-4 h-4 ${
                    selected ? "text-[#E8CF96]" : "text-[#525C6B]"
                  }`}
                  strokeWidth={2}
                />
              </div>

              <div>
                <div className="text-[14px] font-bold leading-snug">
                  {item.title}
                </div>
                <div
                  className={`mt-1 text-[11.5px] font-medium ${
                    selected ? "text-[#E8CF96]" : "text-[#8A6A28]"
                  }`}
                >
                  {item.formatTag} · {item.themeTag}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Week Interactive Experience */}
      <section
        aria-label={`${activeWeekMeta.weekLabel}: ${activeWeekMeta.title}`}
        className="rounded-2xl bg-white border border-[#E5E7EB] p-5 md:p-7 space-y-6 shadow-[0_4px_16px_-6px_rgba(18,20,23,0.08)]"
      >
        {/* Active Week Banner */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 pb-4 border-b border-[#E5E7EB]">
          <div>
            <h2 className="text-[20px] md:text-[22px] font-bold tracking-[-0.02em] text-[#121417]">
              {activeWeekMeta.weekLabel}: {activeWeekMeta.title}
            </h2>
            <p className="mt-1 text-[13.5px] text-[#475569]">
              {activeWeekMeta.description}
            </p>
          </div>
          <span className="self-start md:self-auto inline-flex items-center rounded-full bg-[#ECFDF5] border border-[#10B981]/30 px-3 py-1 text-[12px] font-semibold text-[#065F46] shrink-0">
            {activeWeekMeta.formatTag} · {activeWeekMeta.themeTag}
          </span>
        </div>

        {/* WEEK 1: Educational Video · Waste-Free Week */}
        {activeWeek === 1 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch animate-view-in">
            {/* Visual Story Player */}
            <div className="lg:col-span-7 rounded-2xl bg-[#121417] text-white p-6 flex flex-col justify-between min-h-[280px]">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-white/10 px-3 py-1 text-[11.5px] font-semibold text-[#E8CF96]">
                  {WEEK1_VIDEO_STEPS[videoStepIdx].stepLabel}
                </span>
                <button
                  type="button"
                  onClick={() => setVideoPlaying((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 min-h-[46px] rounded-full bg-[#10B981] px-4 py-2 text-[12px] font-bold text-[#052E22] hover:bg-[#34D399] transition-colors"
                >
                  {videoPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" strokeWidth={2.2} />
                      <span>Pause Preview</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" strokeWidth={2} />
                      <span>Play Visual Guide</span>
                    </>
                  )}
                </button>
              </div>

              {/* Subtle 3-part progress bar inside dark player stage */}
              <div
                aria-label="Guide playback progress"
                className="mt-4 grid grid-cols-3 gap-1.5"
              >
                {WEEK1_VIDEO_STEPS.map((step, idx) => (
                  <div
                    key={step.id}
                    className={`h-1 rounded-full transition-colors duration-300 ${
                      idx <= videoStepIdx ? "bg-[#10B981]" : "bg-white/15"
                    }`}
                  />
                ))}
              </div>

              <div className="my-5 space-y-2.5">
                <h3 className="text-[20px] md:text-[22px] font-bold text-white leading-snug">
                  {WEEK1_VIDEO_STEPS[videoStepIdx].title}
                </h3>
                <p className="text-[14px] leading-relaxed text-[#D4D7DD]">
                  {WEEK1_VIDEO_STEPS[videoStepIdx].description}
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/10">
                <div className="text-[12.5px] text-[#A7F3D0]">
                  Tip: {WEEK1_VIDEO_STEPS[videoStepIdx].homeTip}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setVideoStepIdx(
                        (prev) =>
                          (prev - 1 + WEEK1_VIDEO_STEPS.length) %
                          WEEK1_VIDEO_STEPS.length
                      )
                    }
                    aria-label="Previous video part"
                    className="flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setVideoStepIdx(
                        (prev) => (prev + 1) % WEEK1_VIDEO_STEPS.length
                      )
                    }
                    aria-label="Next video part"
                    className="flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* 3 Clickable Guide Chapters */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-3">
              <div className="text-[13px] font-bold text-[#121417]">
                What Residents See in This Short Guide
              </div>
              <div className="space-y-2.5 flex-1">
                {WEEK1_VIDEO_STEPS.map((step, idx) => {
                  const active = idx === videoStepIdx;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setVideoStepIdx(idx)}
                      className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
                        active
                          ? "bg-[#ECFDF5] border-[#10B981]"
                          : "bg-[#F8F9FA] border-[#E5E7EB] hover:border-[#CBD5E1]"
                      }`}
                    >
                      <div className="text-[11px] font-bold text-[#047857]">
                        {step.stepLabel}
                      </div>
                      <div className="mt-0.5 text-[14px] font-bold text-[#121417]">
                        {step.title}
                      </div>
                      <p className="mt-1 text-[12px] text-[#475569] leading-snug">
                        {step.homeTip}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* WEEK 2: Mini-Game & Quiz · Energy Month */}
        {activeWeek === 2 && (
          <div className="animate-view-in">
            {quizDone ? (
              <div className="max-w-lg mx-auto rounded-2xl bg-[#F8F9FA] border border-[#E5E7EB] p-6 text-center space-y-4">
                <div className="mx-auto flex items-center justify-center w-14 h-14 rounded-2xl bg-[#ECFDF5] border border-[#10B981]/35 text-[#047857]">
                  <CheckCircle2 className="w-7 h-7" strokeWidth={2} />
                </div>
                <h3 className="text-[20px] font-bold text-[#121417]">
                  Challenge Complete
                </h3>
                <div className="text-[28px] font-bold text-[#047857] tabular-nums">
                  {quizScore} of {WEEK2_QUIZ_QUESTIONS.length} Correct
                </div>
                <p className="text-[13.5px] text-[#475569]">
                  Simple everyday cooling habits keep UAE apartments comfortable
                  while cutting wasted electricity.
                </p>
                <button
                  type="button"
                  onClick={handleRestartQuiz}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] rounded-xl bg-[#121417] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#1E2229] transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Play Again</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-5 rounded-2xl bg-[#F8F9FA] border border-[#E5E7EB] p-5 space-y-3">
                  <div className="flex items-center justify-between text-[12px] font-semibold text-[#525C6B]">
                    <span>
                      Question {quizIdx + 1} of {WEEK2_QUIZ_QUESTIONS.length}
                    </span>
                    <span className="tabular-nums">
                      Score: {quizScore}/{WEEK2_QUIZ_QUESTIONS.length}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#E5E7EB] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#10B981] transition-[width] duration-300"
                      style={{
                        width: `${
                          ((quizIdx + 1) / WEEK2_QUIZ_QUESTIONS.length) * 100
                        }%`,
                      }}
                    />
                  </div>
                  <h3 className="pt-2 text-[17px] md:text-[18px] font-bold text-[#121417] leading-snug">
                    {currentQuestion.question}
                  </h3>
                </div>

                <div className="lg:col-span-7 space-y-3">
                  {currentQuestion.options.map((opt) => {
                    const isPicked = quizSelected === opt.id;
                    const isRight = opt.id === currentQuestion.correctId;
                    let cls =
                      "bg-[#F8F9FA] border-[#E5E7EB] text-[#121417] hover:border-[#10B981]/60";
                    if (quizSelected !== null) {
                      if (isRight) {
                        cls =
                          "bg-[#ECFDF5] border-[#10B981] text-[#065F46] font-semibold";
                      } else if (isPicked) {
                        cls = "bg-[#FEF2F2] border-[#EF4444] text-[#991B1B]";
                      } else {
                        cls =
                          "bg-[#F1F5F9] border-[#CBD5E1] text-[#475569]";
                      }
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={quizSelected !== null}
                        onClick={() => handleSelectQuizOption(opt.id)}
                        className={`w-full flex items-center justify-between gap-3 min-h-[54px] rounded-xl border px-4 py-3 text-left text-[14px] transition-colors ${cls}`}
                      >
                        <span>{opt.label}</span>
                        {quizSelected !== null && isRight && (
                          <CheckCircle2 className="w-5 h-5 text-[#047857] shrink-0" />
                        )}
                      </button>
                    );
                  })}

                  {quizSelected !== null && (
                    <div
                      role="status"
                      className="rounded-xl bg-[#ECFDF5] border border-[#10B981]/35 p-4 space-y-3 animate-view-in"
                    >
                      <div className="text-[14px] font-bold text-[#065F46]">
                        {quizSelected === currentQuestion.correctId
                          ? "That's right!"
                          : "Good to know:"}
                      </div>
                      <p className="text-[13px] text-[#065F46] leading-relaxed">
                        {currentQuestion.explanation}
                      </p>
                      <button
                        type="button"
                        onClick={handleNextQuizQuestion}
                        className="w-full min-h-[44px] rounded-xl bg-[#121417] text-white text-[13.5px] font-semibold hover:bg-[#1E2229] transition-colors"
                      >
                        {quizIdx + 1 < WEEK2_QUIZ_QUESTIONS.length
                          ? "Next Question"
                          : "See Quiz Summary"}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* WEEK 3: Infographic & Tip · Gulf ESG Facts */}
        {activeWeek === 3 && (
          <div className="space-y-4 animate-view-in">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {WEEK3_DIGEST_CARDS.map((card, idx) => {
                const selected = idx === digestIdx;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setDigestIdx(idx)}
                    aria-pressed={selected}
                    className={`rounded-2xl border p-5 text-left flex flex-col justify-between gap-4 transition-colors ${
                      selected
                        ? "bg-[#121417] border-[#121417] text-white shadow-sm"
                        : "bg-[#F8F9FA] border-[#E5E7EB] text-[#121417] hover:border-[#CBD5E1]"
                    }`}
                  >
                    <div className="space-y-2.5">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          selected
                            ? "bg-[#241F17] border border-[#C5A059]/50 text-[#E8CF96]"
                            : "bg-white border border-[#E5E7EB] text-[#8A6A28]"
                        }`}
                      >
                        {card.tag}
                      </span>
                      <p
                        className={`text-[14px] font-semibold leading-relaxed ${
                          selected ? "text-white" : "text-[#121417]"
                        }`}
                      >
                        {card.milestone}
                      </p>
                    </div>

                    <div
                      className={`rounded-xl p-3.5 border ${
                        selected
                          ? "bg-white/10 border-white/15"
                          : "bg-white border-[#E5E7EB]"
                      }`}
                    >
                      <div
                        className={`text-[11.5px] font-bold ${
                          selected ? "text-[#A7F3D0]" : "text-[#047857]"
                        }`}
                      >
                        {card.homeTipTitle}
                      </div>
                      <p
                        className={`mt-1 text-[12.5px] leading-snug ${
                          selected ? "text-[#D4D7DD]" : "text-[#475569]"
                        }`}
                      >
                        {card.homeTipDetail}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* WEEK 4: Resident Survey · Diversity & Mobility */}
        {activeWeek === 4 && (
          <div className="animate-view-in">
            {pollSubmitted ? (
              <div className="max-w-2xl mx-auto rounded-2xl bg-[#ECFDF5] border border-[#10B981]/40 p-6 space-y-4">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2
                    className="w-6 h-6 text-[#047857] shrink-0"
                    strokeWidth={2.2}
                  />
                  <h3 className="text-[19px] font-bold text-[#052E22]">
                    Thank You for Sharing Your Feedback
                  </h3>
                </div>
                <p className="text-[13.5px] text-[#065F46] leading-relaxed">
                  Resident responses help plan shared carpooling, electric
                  vehicle readiness, and welcoming community events across DAMAC
                  neighborhoods.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  {WEEK4_SURVEY_QUESTIONS.map((q) => {
                    const chosenOpt = q.options.find(
                      (o) => o.id === pollAnswers[q.id]
                    );
                    return (
                      <div
                        key={q.id}
                        className="rounded-xl bg-white border border-[#10B981]/30 p-3.5"
                      >
                        <div className="text-[11px] font-bold text-[#047857]">
                          {q.topic}
                        </div>
                        <div className="mt-1 text-[13px] font-semibold text-[#121417] leading-snug">
                          {chosenOpt?.label}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setPollSubmitted(false)}
                  className="inline-flex items-center justify-center min-h-[44px] rounded-xl bg-white border border-[#10B981]/40 px-4 py-2 text-[13px] font-semibold text-[#065F46] hover:bg-[#D1FAE5] transition-colors"
                >
                  Change My Answers
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (pollCount === 3) setPollSubmitted(true);
                }}
                className="space-y-5"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  {WEEK4_SURVEY_QUESTIONS.map((q) => {
                    const selected = pollAnswers[q.id];
                    return (
                      <div
                        key={q.id}
                        className="rounded-2xl bg-[#F8F9FA] border border-[#E5E7EB] p-4"
                      >
                        <fieldset className="m-0 min-w-0 border-0 p-0 flex flex-col gap-3 h-full">
                          <legend className="block w-full p-0 text-[14px] font-bold text-[#121417] leading-snug">
                            {q.question}
                          </legend>
                          <div className="text-[11.5px] font-semibold text-[#8A6A28]">
                            {q.topic}
                          </div>

                          <div className="space-y-2 pt-1 mt-auto">
                            {q.options.map((opt) => {
                              const active = selected === opt.id;
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() =>
                                    setPollAnswers((prev) => ({
                                      ...prev,
                                      [q.id]: opt.id,
                                    }))
                                  }
                                  aria-pressed={active}
                                  className={`w-full flex items-center justify-between gap-2.5 min-h-[46px] rounded-xl border px-3.5 py-2.5 text-left text-[13px] transition-colors ${
                                    active
                                      ? "bg-[#ECFDF5] border-[#10B981] text-[#065F46] font-semibold"
                                      : "bg-white border-[#E5E7EB] text-[#121417] font-medium hover:border-[#CBD5E1]"
                                  }`}
                                >
                                  <span>{opt.label}</span>
                                  <span
                                    className={`flex items-center justify-center w-5 h-5 rounded-full border shrink-0 ${
                                      active
                                        ? "bg-[#10B981] border-[#10B981] text-[#052E22]"
                                        : "bg-white border-[#CBD5E1]"
                                    }`}
                                  >
                                    {active && (
                                      <Check
                                        className="w-3.5 h-3.5"
                                        strokeWidth={2.5}
                                      />
                                    )}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </fieldset>
                      </div>
                    );
                  })}
                </div>

                <div className="max-w-sm mx-auto">
                  <button
                    type="submit"
                    disabled={pollCount < 3}
                    className={`w-full min-h-[48px] rounded-xl text-[14px] font-bold transition-colors ${
                      pollCount === 3
                        ? "bg-[#10B981] text-[#052E22] hover:bg-[#34D399]"
                        : "bg-[#E5E7EB] text-[#475569] cursor-not-allowed"
                    }`}
                  >
                    {pollCount === 3
                      ? "Share My Feedback"
                      : `Please answer all 3 questions (${pollCount}/3)`}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Simple Week-to-Week Navigation */}
        <div className="flex items-center justify-between pt-4 border-t border-[#E5E7EB]">
          <button
            type="button"
            disabled={activeWeek === 1}
            onClick={() =>
              onSelectWeek(Math.max(1, activeWeek - 1) as WeekNumber)
            }
            className="inline-flex items-center gap-1.5 min-h-[44px] rounded-xl bg-[#F8F9FA] border border-[#E5E7EB] px-4 py-2 text-[13px] font-semibold text-[#121417] disabled:opacity-40 hover:bg-[#ECEEF1] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous Week</span>
          </button>

          <span className="text-[12.5px] font-semibold text-[#525C6B] tabular-nums">
            Week {activeWeek} of 4
          </span>

          <button
            type="button"
            disabled={activeWeek === 4}
            onClick={() =>
              onSelectWeek(Math.min(4, activeWeek + 1) as WeekNumber)
            }
            className="inline-flex items-center gap-1.5 min-h-[44px] rounded-xl bg-[#121417] px-4 py-2 text-[13px] font-semibold text-white disabled:opacity-40 hover:bg-[#1E2229] transition-colors"
          >
            <span>Next Week</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
