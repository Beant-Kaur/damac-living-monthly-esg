"use client";

import Image from "next/image";
import { useState } from "react";
import {
  BarChart3,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  FileText,
  Flame,
  HelpCircle,
  RotateCcw,
  Upload,
} from "lucide-react";
import {
  EDITORIAL_MONTHS,
  MONTH1_VIDEO,
  MONTH2_CHALLENGE,
  MONTH3_DIGEST_CARDS,
  MONTH4_QUIZ_QUESTIONS,
  MONTH4_SURVEY_QUESTIONS,
} from "@/data/proposal-data";
import type { EditorialMonthNumber } from "@/types/proposal";

interface EditorialPlanTabProps {
  activeMonth: EditorialMonthNumber;
  onSelectMonth: (month: EditorialMonthNumber) => void;
}

export function EditorialPlanTab({
  activeMonth,
  onSelectMonth,
}: EditorialPlanTabProps) {
  // Month 02 state: Challenge proof upload simulation / file selection
  const [proofUploads, setProofUploads] = useState<Record<string, string>>({});

  // Month 03 state: Digest card focus
  const [digestIdx, setDigestIdx] = useState(0);

  // Month 04 state: Resident Pulse Survey & Household Sustainability Quiz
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

  const [quizIdx, setQuizIdx] = useState(0);
  const [quizSelected, setQuizSelected] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  const activeMeta =
    EDITORIAL_MONTHS.find((m) => m.month === activeMonth) ??
    EDITORIAL_MONTHS[0];

  const getMonthIcon = (month: EditorialMonthNumber) => {
    switch (month) {
      case 1:
        return Clapperboard;
      case 2:
        return Flame;
      case 3:
        return FileText;
      case 4:
        return BarChart3;
    }
  };

  // Month 04 Quiz helpers
  const currentQuestion = MONTH4_QUIZ_QUESTIONS[quizIdx];
  const handleSelectQuizOption = (optionId: string) => {
    if (quizSelected !== null) return;
    setQuizSelected(optionId);
    if (optionId === currentQuestion.correctId) {
      setQuizScore((prev) => prev + 1);
    }
  };

  const handleNextQuizQuestion = () => {
    if (quizIdx + 1 < MONTH4_QUIZ_QUESTIONS.length) {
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

  const pollCount =
    (pollAnswers.carpool ? 1 : 0) +
    (pollAnswers.ev ? 1 : 0) +
    (pollAnswers.events ? 1 : 0);

  return (
    <div className="space-y-6 animate-view-in">
      {/* Section Header */}
      <div>
        <h1 className="text-[20px] md:text-[24px] font-bold tracking-[-0.02em] text-[#121417]">
          4-Month Editorial Plan Examples
        </h1>
        <p className="mt-1 text-[13.5px] text-[#525C6B]">
          One curated sustainability piece published every month inside the
          DAMAC Living App. Select any month below to preview it.
        </p>
      </div>

      {/* Month 01 - Month 04 Selector Cards */}
      <div
        role="tablist"
        aria-label="Select monthly example"
        className="grid grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {EDITORIAL_MONTHS.map((item) => {
          const selected = item.month === activeMonth;
          const Icon = getMonthIcon(item.month);
          return (
            <button
              key={item.month}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => onSelectMonth(item.month)}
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
                  {item.monthLabel}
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

      {/* Active Month Stage */}
      <section
        aria-label={`${activeMeta.monthLabel}: ${activeMeta.title}`}
        className="rounded-2xl bg-white border border-[#E5E7EB] p-5 md:p-7 space-y-6 shadow-[0_4px_16px_-6px_rgba(18,20,23,0.08)]"
      >
        {/* Active Month Banner */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 pb-4 border-b border-[#E5E7EB]">
          <div>
            <h2 className="text-[20px] md:text-[22px] font-bold tracking-[-0.02em] text-[#121417]">
              {activeMeta.monthLabel}: {activeMeta.title}
            </h2>
            <p className="mt-1 text-[13.5px] text-[#475569]">
              {activeMeta.description}
            </p>
          </div>
          <span className="self-start md:self-auto inline-flex items-center rounded-full bg-[#ECFDF5] border border-[#10B981]/30 px-3 py-1 text-[12px] font-semibold text-[#065F46] shrink-0">
            {activeMeta.formatTag} · {activeMeta.themeTag}
          </span>
        </div>

        {/* MONTH 01: Clean Educational Video Only ("Less Is More") */}
        {activeMonth === 1 && (
          <div className="max-w-3xl mx-auto space-y-4 animate-view-in">
            <h3 className="text-[19px] md:text-[21px] font-bold text-[#121417]">
              {MONTH1_VIDEO.title}
            </h3>

            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-[#121417] border border-[#E5E7EB] shadow-xs">
              <video
                controls
                playsInline
                preload="metadata"
                poster={MONTH1_VIDEO.posterSrc}
                src={MONTH1_VIDEO.videoSrc}
                className="w-full h-full object-contain"
              >
                Your browser does not support video playback.
              </video>
            </div>

            <p className="text-[14px] leading-relaxed text-[#475569]">
              {MONTH1_VIDEO.description}
            </p>

            <p className="text-[12.5px] text-[#525C6B] italic">
              {MONTH1_VIDEO.customizationNote}
            </p>
          </div>
        )}

        {/* MONTH 02: Community Action Challenge (Uploaded File 4 + Proof Upload Preview) */}
        {activeMonth === 2 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-view-in">
            {/* Uploaded File 4 Visual Graphic (object-contain on seamless #F9FEEA canvas) */}
            <div className="lg:col-span-5 rounded-2xl border border-[#E5E7EB] bg-[#F9FEEA] p-4 flex items-center justify-center">
              <div className="relative w-full aspect-square max-w-[360px]">
                <Image
                  src={MONTH2_CHALLENGE.imageSrc}
                  alt={MONTH2_CHALLENGE.imageAlt}
                  fill
                  className="object-contain"
                />
              </div>
            </div>

            {/* Interactive Challenge Participation Preview */}
            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-2xl bg-[#ECFDF5] border border-[#10B981]/35 p-5 space-y-2">
                <h3 className="text-[17px] font-bold text-[#052E22]">
                  {MONTH2_CHALLENGE.actionTitle}
                </h3>
                <p className="text-[13.5px] leading-relaxed text-[#065F46]">
                  {MONTH2_CHALLENGE.actionDescription}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-[14px] font-bold text-[#121417]">
                    Resident Proof Upload Preview
                  </h4>
                  {Object.keys(proofUploads).length > 0 && (
                    <button
                      type="button"
                      onClick={() => setProofUploads({})}
                      className="text-[12px] font-semibold text-[#525C6B] hover:text-[#121417]"
                    >
                      Clear Previews
                    </button>
                  )}
                </div>

                {MONTH2_CHALLENGE.proofSlots.map((slot) => {
                  const uploadedFile = proofUploads[slot.id];
                  return (
                    <div
                      key={slot.id}
                      className={`rounded-2xl border p-4 transition-colors ${
                        uploadedFile
                          ? "bg-[#ECFDF5] border-[#10B981]"
                          : "bg-[#F8F9FA] border-[#E5E7EB]"
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <div className="space-y-1">
                          <div className="text-[14px] font-bold text-[#121417]">
                            {slot.title}
                          </div>
                          <p className="text-[12.5px] text-[#475569] leading-snug">
                            {uploadedFile
                              ? `Attached: ${uploadedFile} — Ready for community challenge entry.`
                              : slot.subtitle}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <label className="inline-flex items-center gap-1.5 min-h-[44px] cursor-pointer rounded-xl bg-white border border-[#E5E7EB] px-3.5 py-2 text-[12.5px] font-semibold text-[#121417] hover:bg-[#F1F5F9] transition-colors">
                            <Upload className="w-3.5 h-3.5 text-[#047857]" />
                            <span>
                              {uploadedFile ? "Change File" : "Choose Photo / Bill"}
                            </span>
                            <input
                              type="file"
                              accept="image/*,.pdf"
                              className="sr-only"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  setProofUploads((prev) => ({
                                    ...prev,
                                    [slot.id]: file.name,
                                  }));
                                }
                              }}
                            />
                          </label>

                          {!uploadedFile && (
                            <button
                              type="button"
                              onClick={() =>
                                setProofUploads((prev) => ({
                                  ...prev,
                                  [slot.id]: slot.sampleName,
                                }))
                              }
                              className="min-h-[44px] rounded-xl bg-[#121417] px-3.5 py-2 text-[12px] font-semibold text-white hover:bg-[#1E2229] transition-colors"
                            >
                              Demo Proof
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* MONTH 03: "Did You Know?" UAE Sustainability Digest (Uploaded Files 5, 6, 7) */}
        {activeMonth === 3 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-view-in">
            {MONTH3_DIGEST_CARDS.map((card, idx) => {
              const selected = idx === digestIdx;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setDigestIdx(idx)}
                  aria-pressed={selected}
                  className={`rounded-2xl border overflow-hidden text-left flex flex-col justify-between transition-colors ${
                    selected
                      ? "bg-[#121417] border-[#121417] text-white shadow-sm"
                      : "bg-[#F8F9FA] border-[#E5E7EB] text-[#121417] hover:border-[#CBD5E1]"
                  }`}
                >
                  <div>
                    {/* Full-Width 16:9 Real Photo Container */}
                    <div className="relative aspect-video w-full overflow-hidden bg-[#ECEEF1]">
                      <Image
                        src={card.imageSrc}
                        alt={card.imageAlt}
                        fill
                        className={card.imageClassName}
                      />
                    </div>

                    <div className="p-5 pb-3 space-y-2.5">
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
                  </div>

                  <div className="p-5 pt-2">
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
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* MONTH 04: Visual Header Banner (Uploaded File 2) + Resident Poll + Interactive Quiz */}
        {activeMonth === 4 && (
          <div className="space-y-8 animate-view-in">
            {/* Sleek 16:9 Uploaded File 2 Header Banner */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center rounded-2xl bg-[#F8F9FA] border border-[#E5E7EB] p-4 md:p-5">
              <div className="lg:col-span-6 relative aspect-video w-full rounded-xl overflow-hidden bg-[#121417]">
                <Image
                  src="/damac-community-2.jpg"
                  alt="Aerial view of sunlit DAMAC Lagoons residences and greenery"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="lg:col-span-6 space-y-2 px-1">
                <span className="inline-flex items-center rounded-full bg-[#ECFDF5] border border-[#10B981]/30 px-3 py-0.5 text-[11.5px] font-bold text-[#065F46]">
                  Community Feedback &amp; Quick Knowledge Check
                </span>
                <h3 className="text-[18px] md:text-[20px] font-bold text-[#121417]">
                  Listening to Residents Across Our Neighborhoods
                </h3>
                <p className="text-[13.5px] text-[#475569] leading-relaxed">
                  Residents share preferences on neighborhood carpooling, EV
                  parking, and family sustainability gatherings, plus take a
                  quick 4-question household check based on our monthly series.
                </p>
              </div>
            </div>

            {/* Part A: Tap-to-Vote Resident Pulse Survey */}
            <div className="space-y-4">
              <h3 className="text-[17px] font-bold text-[#121417]">
                1. Community Resident Pulse Survey
              </h3>

              {pollSubmitted ? (
                <div className="max-w-2xl mx-auto rounded-2xl bg-[#ECFDF5] border border-[#10B981]/40 p-6 space-y-4">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="w-6 h-6 text-[#047857] shrink-0"
                      strokeWidth={2.2}
                    />
                    <h4 className="text-[18px] font-bold text-[#052E22]">
                      Thank You for Sharing Your Feedback
                    </h4>
                  </div>
                  <p className="text-[13.5px] text-[#065F46] leading-relaxed">
                    Resident responses guide shared carpooling, electric-vehicle
                    readiness, and welcoming community events across DAMAC
                    neighborhoods.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                    {MONTH4_SURVEY_QUESTIONS.map((q) => {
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
                    {MONTH4_SURVEY_QUESTIONS.map((q) => {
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

            {/* Part B: Relocated Multiple-Choice Quiz (Aligned to Video Categories: Recyclables, Organic / General Waste, E-Waste & Batteries) */}
            <div className="pt-6 border-t border-[#E5E7EB] space-y-4">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#047857]" />
                <h3 className="text-[17px] font-bold text-[#121417]">
                  2. Quick Resident Sustainability Quiz
                </h3>
              </div>

              {quizDone ? (
                <div className="max-w-lg mx-auto rounded-2xl bg-[#F8F9FA] border border-[#E5E7EB] p-6 text-center space-y-4">
                  <div className="mx-auto flex items-center justify-center w-14 h-14 rounded-2xl bg-[#ECFDF5] border border-[#10B981]/35 text-[#047857]">
                    <CheckCircle2 className="w-7 h-7" strokeWidth={2} />
                  </div>
                  <h4 className="text-[20px] font-bold text-[#121417]">
                    Quiz Complete
                  </h4>
                  <div className="text-[28px] font-bold text-[#047857] tabular-nums">
                    {quizScore} of {MONTH4_QUIZ_QUESTIONS.length} Correct
                  </div>
                  <p className="text-[13.5px] text-[#475569]">
                    Simple daily waste separation and smart cooling habits keep
                    DAMAC neighborhoods cleaner and greener.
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
                        Question {quizIdx + 1} of {MONTH4_QUIZ_QUESTIONS.length}
                      </span>
                      <span className="tabular-nums">
                        Score: {quizScore}/{MONTH4_QUIZ_QUESTIONS.length}
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[#E5E7EB] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#10B981] transition-[width] duration-300"
                        style={{
                          width: `${
                            ((quizIdx + 1) / MONTH4_QUIZ_QUESTIONS.length) * 100
                          }%`,
                        }}
                      />
                    </div>
                    <h4 className="pt-2 text-[17px] md:text-[18px] font-bold text-[#121417] leading-snug">
                      {currentQuestion.question}
                    </h4>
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
                          {quizIdx + 1 < MONTH4_QUIZ_QUESTIONS.length
                            ? "Next Question"
                            : "See Quiz Summary"}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Month-to-Month Footer Navigation */}
        <div className="flex items-center justify-between pt-4 border-t border-[#E5E7EB]">
          <button
            type="button"
            disabled={activeMonth === 1}
            onClick={() =>
              onSelectMonth(Math.max(1, activeMonth - 1) as EditorialMonthNumber)
            }
            className="inline-flex items-center gap-1.5 min-h-[44px] rounded-xl bg-[#F8F9FA] border border-[#E5E7EB] px-4 py-2 text-[13px] font-semibold text-[#121417] disabled:opacity-40 hover:bg-[#ECEEF1] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous Month</span>
          </button>

          <span className="text-[12.5px] font-semibold text-[#525C6B] tabular-nums">
            Month {activeMonth} of 4
          </span>

          <button
            type="button"
            disabled={activeMonth === 4}
            onClick={() =>
              onSelectMonth(Math.min(4, activeMonth + 1) as EditorialMonthNumber)
            }
            className="inline-flex items-center gap-1.5 min-h-[44px] rounded-xl bg-[#121417] px-4 py-2 text-[13px] font-semibold text-white disabled:opacity-40 hover:bg-[#1E2229] transition-colors"
          >
            <span>Next Month</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
