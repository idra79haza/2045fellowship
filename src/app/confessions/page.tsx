"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Heart, Sparkles, Send, ArrowRight, Loader2, Filter } from "lucide-react";
import { CATEGORIES, ComparisonCategory, Confession, getCategoryInfo } from "@/lib/types";
import { MOCK_CONFESSIONS } from "@/lib/mockData";
import { addConfession, getMyConfessions, getReactions, toggleReaction } from "@/lib/store";

export default function ConfessionsPage() {
  const [activeTab, setActiveTab] = useState<"read" | "write">("read");
  const [filterCategory, setFilterCategory] = useState<ComparisonCategory | "all">("all");
  const [allConfessions, setAllConfessions] = useState<Confession[]>(MOCK_CONFESSIONS);
  const [reactions, setReactions] = useState<Record<string, { empathy: boolean; cheer: boolean }>>({});

  // Write form state
  const [selectedCategory, setSelectedCategory] = useState<ComparisonCategory>("appearance");
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showReframing, setShowReframing] = useState(false);
  const [reframingText, setReframingText] = useState("");
  const [reframingRevealed, setReframingRevealed] = useState(0);

  useEffect(() => {
    setReactions(getReactions());
    const myConfs = getMyConfessions();
    if (myConfs.length > 0) {
      setAllConfessions([...myConfs, ...MOCK_CONFESSIONS]);
    }
  }, []);

  function handleReact(confessionId: string, type: "empathy" | "cheer") {
    const isNew = toggleReaction(confessionId, type);
    setReactions(getReactions());
    setAllConfessions((prev) =>
      prev.map((c) => {
        if (c.id !== confessionId) return c;
        const delta = isNew ? 1 : -1;
        return {
          ...c,
          empathyCount: type === "empathy" ? c.empathyCount + delta : c.empathyCount,
          cheerCount: type === "cheer" ? c.cheerCount + delta : c.cheerCount,
        };
      })
    );
  }

  function handleSubmit() {
    if (!content.trim()) return;
    setIsSubmitting(true);

    setTimeout(() => {
      const conf = addConfession(selectedCategory, content);
      setIsSubmitting(false);
      setShowReframing(true);
      setReframingText(conf.reframing || "");
      setReframingRevealed(0);

      // Typewriter effect
      const text = conf.reframing || "";
      let i = 0;
      const timer = setInterval(() => {
        i += 2;
        setReframingRevealed(i);
        if (i >= text.length) clearInterval(timer);
      }, 20);
    }, 2000);
  }

  function closeReframing() {
    setShowReframing(false);
    setContent("");
    setActiveTab("read");
    const myConfs = getMyConfessions();
    setAllConfessions([...myConfs, ...MOCK_CONFESSIONS]);
  }

  const filteredConfessions =
    filterCategory === "all"
      ? allConfessions
      : allConfessions.filter((c) => c.category === filterCategory);

  return (
    <div className="min-h-screen gradient-bg py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 animate-slide-up">
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-4">
            <span className="gradient-text">익명 고백</span>
          </h1>
          <p className="text-gray-500 text-lg">
            비교 때문에 힘들었던 경험을 나누고, 새로운 시각을 얻으세요
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 bg-white rounded-xl p-1.5 shadow-sm">
          <button
            onClick={() => setActiveTab("read")}
            className={`flex-1 py-3 rounded-lg text-sm font-semibold transition-all ${
              activeTab === "read"
                ? "gradient-card text-white shadow-md"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            다른 사람의 고백 읽기
          </button>
          <button
            onClick={() => setActiveTab("write")}
            className={`flex-1 py-3 rounded-lg text-sm font-semibold transition-all ${
              activeTab === "write"
                ? "gradient-card text-white shadow-md"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            나도 고백하기
          </button>
        </div>

        {/* ─── Read Tab ───────────────────────── */}
        {activeTab === "read" && (
          <div>
            {/* Category filter */}
            <div className="flex gap-2 overflow-x-auto pb-2 mb-6 custom-scrollbar">
              <button
                onClick={() => setFilterCategory("all")}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  filterCategory === "all"
                    ? "gradient-card text-white shadow-md"
                    : "bg-white text-gray-500 hover:bg-gray-50"
                }`}
              >
                전체
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setFilterCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                    filterCategory === cat.id
                      ? "text-white shadow-md"
                      : "bg-white text-gray-500 hover:bg-gray-50"
                  }`}
                  style={
                    filterCategory === cat.id
                      ? { backgroundColor: cat.color }
                      : undefined
                  }
                >
                  {cat.icon} {cat.label}
                </button>
              ))}
            </div>

            {/* Confession cards */}
            <div className="space-y-4">
              {filteredConfessions.map((conf) => {
                const catInfo = getCategoryInfo(conf.category);
                const myReaction = reactions[conf.id] || { empathy: false, cheer: false };
                const timeAgo = getTimeAgo(conf.createdAt);

                return (
                  <div
                    key={conf.id}
                    className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-all"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
                        style={{
                          backgroundColor: catInfo.bgColor,
                          color: catInfo.color,
                        }}
                      >
                        {catInfo.icon} {catInfo.label}
                      </span>
                      <span className="text-xs text-gray-400">{timeAgo}</span>
                    </div>

                    <p className="text-gray-700 leading-relaxed mb-4">
                      {conf.content}
                    </p>

                    {/* Reframing */}
                    {conf.reframing && (
                      <div className="bg-primary-50 rounded-xl p-4 mb-4 border border-primary-100">
                        <div className="flex items-center gap-2 text-primary-600 text-sm font-semibold mb-2">
                          <Sparkles className="w-4 h-4" />
                          리프레이밍
                        </div>
                        <p className="text-sm text-gray-600 leading-relaxed">
                          {conf.reframing}
                        </p>
                      </div>
                    )}

                    {/* Reactions */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleReact(conf.id, "empathy")}
                        className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          myReaction.empathy
                            ? "bg-rose-50 text-rose-500 border border-rose-200"
                            : "bg-gray-50 text-gray-500 hover:bg-rose-50 hover:text-rose-400"
                        }`}
                      >
                        <Heart
                          className="w-4 h-4"
                          fill={myReaction.empathy ? "currentColor" : "none"}
                        />
                        나도 그래 {conf.empathyCount}
                      </button>
                      <button
                        onClick={() => handleReact(conf.id, "cheer")}
                        className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          myReaction.cheer
                            ? "bg-amber-50 text-amber-500 border border-amber-200"
                            : "bg-gray-50 text-gray-500 hover:bg-amber-50 hover:text-amber-400"
                        }`}
                      >
                        💪 힘내 {conf.cheerCount}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ─── Write Tab ──────────────────────── */}
        {activeTab === "write" && !showReframing && (
          <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm animate-slide-up">
            <h3 className="text-lg font-bold mb-6">
              비교 때문에 힘들었던 경험을 나눠주세요
            </h3>

            {/* Category selection */}
            <div className="mb-6">
              <label className="text-sm font-medium text-gray-600 mb-3 block">
                어떤 영역의 비교인가요?
              </label>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      selectedCategory === cat.id
                        ? "text-white shadow-md"
                        : "bg-gray-50 text-gray-500 hover:bg-gray-100"
                    }`}
                    style={
                      selectedCategory === cat.id
                        ? { backgroundColor: cat.color }
                        : undefined
                    }
                  >
                    {cat.icon} {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="mb-6">
              <label className="text-sm font-medium text-gray-600 mb-3 block">
                솔직하게 적어주세요 (익명으로 게시됩니다)
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="비교 때문에 힘들었던 경험, 쓸데없이 쓴 돈, 받았던 스트레스... 무엇이든 좋아요."
                rows={6}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none resize-none text-gray-700 placeholder-gray-300 transition-all"
              />
              <p className="text-xs text-gray-400 mt-2">
                {content.length}/500자
              </p>
            </div>

            {/* Submit */}
            <button
              onClick={handleSubmit}
              disabled={!content.trim() || isSubmitting}
              className="w-full flex items-center justify-center gap-2 py-4 gradient-card text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all disabled:opacity-40"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  AI가 리프레이밍 중...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  익명으로 공유하고 리프레이밍 받기
                </>
              )}
            </button>

            <p className="text-xs text-gray-400 text-center mt-4">
              고백은 익명으로 게시되며, AI가 새로운 시각의 리프레이밍 메시지를 제공합니다
            </p>
          </div>
        )}

        {/* ─── Reframing Modal ────────────────── */}
        {showReframing && (
          <div className="animate-scale-in">
            <div className="bg-white rounded-3xl p-8 md:p-10 border border-gray-100 shadow-lg">
              <div className="text-center mb-8">
                <div className="w-16 h-16 rounded-full bg-primary-50 flex items-center justify-center mx-auto mb-4 animate-bounce-in">
                  <Sparkles className="w-8 h-8 text-primary-500" />
                </div>
                <h2 className="text-2xl font-extrabold mb-2">
                  새로운 시각으로 바라보기
                </h2>
                <p className="text-gray-400 text-sm">
                  AI가 당신의 이야기를 다른 관점으로 리프레이밍했습니다
                </p>
              </div>

              {/* Original confession */}
              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <p className="text-sm text-gray-500 mb-1 font-medium">나의 고백</p>
                <p className="text-gray-700 text-sm leading-relaxed">{content}</p>
              </div>

              {/* Reframing with typewriter effect */}
              <div className="bg-primary-50 rounded-xl p-6 border border-primary-100 mb-8">
                <div className="flex items-center gap-2 text-primary-600 text-sm font-semibold mb-3">
                  <Sparkles className="w-4 h-4" />
                  AI 리프레이밍
                </div>
                <p className="text-gray-700 leading-relaxed">
                  {reframingText.slice(0, reframingRevealed)}
                  {reframingRevealed < reframingText.length && (
                    <span className="inline-block w-0.5 h-5 bg-primary-500 animate-pulse ml-0.5" />
                  )}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={closeReframing}
                  className="flex-1 flex items-center justify-center gap-2 py-4 gradient-card text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all"
                >
                  다른 고백도 읽어보기
                  <ArrowRight className="w-4 h-4" />
                </button>
                <Link
                  href="/challenge"
                  className="flex-1 flex items-center justify-center gap-2 py-4 gradient-card-success text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all"
                >
                  21일 챌린지 시작하기
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function getTimeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 60) return `${minutes}분 전`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}시간 전`;
  const days = Math.floor(hours / 24);
  return `${days}일 전`;
}
