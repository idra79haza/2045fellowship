"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  CalendarDays, MapPin, Users, Clock, Tag, CheckCircle2, Heart,
} from "lucide-react";
import { isLoggedIn } from "@/lib/store";
import { MOCK_EVENTS } from "@/lib/mockData";

const CATEGORIES = ["전체", "건강", "식사", "교육", "문화", "취미"];

const CATEGORY_COLORS: Record<string, string> = {
  건강: "bg-emerald-50 text-emerald-600",
  식사: "bg-orange-50 text-orange-600",
  교육: "bg-blue-50 text-blue-600",
  문화: "bg-purple-50 text-purple-600",
  취미: "bg-pink-50 text-pink-600",
};

export default function CommunityPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [activeCategory, setActiveCategory] = useState("전체");
  const [joined, setJoined] = useState<Set<string>>(new Set());

  useEffect(() => {
    setMounted(true);
    if (!isLoggedIn()) { router.push("/login"); return; }
  }, [router]);

  if (!mounted) return null;

  const filtered = MOCK_EVENTS.filter(
    (e) => activeCategory === "전체" || e.category === activeCategory
  );

  const toggleJoin = (id: string) => {
    setJoined((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Heart className="w-7 h-7 text-primary-500" />
            커뮤니티
          </h1>
          <p className="text-gray-500 mt-1">
            동네 모임에 참여하고, 이웃과 함께하는 시간을 만드세요
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeCategory === cat
                  ? "gradient-card text-white shadow-sm"
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((event) => {
            const isFull = event.currentParticipants >= event.maxParticipants;
            const isJoined = joined.has(event.id);

            return (
              <div
                key={event.id}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 group"
              >
                {/* Header gradient */}
                <div className="h-2 gradient-card" />

                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${CATEGORY_COLORS[event.category] || "bg-gray-50 text-gray-600"}`}>
                      <Tag className="w-3 h-3 inline mr-1" />
                      {event.category}
                    </span>
                    {isFull && (
                      <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-red-50 text-red-500">
                        마감
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold mb-2 group-hover:text-primary-600 transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                    {event.description}
                  </p>

                  <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-2">
                      <CalendarDays className="w-4 h-4 text-gray-400" />
                      {event.date} ({event.time})
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      {event.location}
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gray-400" />
                      {event.currentParticipants}/{event.maxParticipants}명 참여
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full bg-gray-100 rounded-full h-1.5 mb-4">
                    <div
                      className="h-1.5 rounded-full gradient-card transition-all"
                      style={{ width: `${(event.currentParticipants / event.maxParticipants) * 100}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">주최: {event.organizer}</span>
                    <button
                      onClick={() => toggleJoin(event.id)}
                      disabled={isFull && !isJoined}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                        isJoined
                          ? "bg-safe-50 text-safe-600 border border-safe-200"
                          : isFull
                          ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                          : "gradient-card text-white hover:opacity-90 shadow-sm"
                      }`}
                    >
                      {isJoined ? (
                        <span className="flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4" />
                          참여중
                        </span>
                      ) : isFull ? (
                        "마감됨"
                      ) : (
                        "참여하기"
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
