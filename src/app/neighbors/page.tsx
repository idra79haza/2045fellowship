"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Users, MapPin, Heart, Flame, MessageCircle, Search, Filter,
} from "lucide-react";
import { isLoggedIn, getUser } from "@/lib/store";
import { MOCK_NEIGHBORS } from "@/lib/mockData";
import { Neighbor, MOOD_EMOJIS, MoodLevel } from "@/lib/types";

const INTEREST_FILTERS = ["전체", "산책", "독서", "요리", "운동", "게임", "영화", "등산", "바둑", "요가"];

function NeighborCard({ neighbor, onConnect }: { neighbor: Neighbor; onConnect: () => void }) {
  const daysSinceCheckIn = Math.floor(
    (Date.now() - new Date(neighbor.lastCheckIn).getTime()) / 86400000
  );
  const isActive = daysSinceCheckIn === 0;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 group">
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-200 to-warm-200 flex items-center justify-center text-xl font-bold text-primary-700 shrink-0 group-hover:scale-105 transition-transform">
          {neighbor.name[0]}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-bold text-lg">{neighbor.name}</span>
            <span className="text-sm text-gray-400">{neighbor.age}세</span>
            {isActive && (
              <span className="flex items-center gap-1 text-xs text-safe-600 bg-safe-50 px-2 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-safe-500 animate-pulse" />
                오늘 체크인
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 text-sm text-gray-500 mb-2">
            <MapPin className="w-3.5 h-3.5" />
            {neighbor.district}
            {neighbor.streak > 0 && (
              <span className="flex items-center gap-1 ml-2">
                <Flame className="w-3.5 h-3.5 text-orange-500" />
                <span className="text-orange-600 font-medium">{neighbor.streak}일 연속</span>
              </span>
            )}
          </div>

          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{neighbor.bio}</p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {neighbor.interests.map((interest) => (
              <span
                key={interest}
                className="px-2.5 py-1 text-xs font-medium rounded-full bg-primary-50 text-primary-600"
              >
                {interest}
              </span>
            ))}
          </div>

          <div className="flex gap-2">
            <button
              onClick={onConnect}
              className="flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-medium text-white gradient-card hover:opacity-90 transition-opacity shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              안부 인사
            </button>
            <button className="flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-medium text-primary-600 bg-primary-50 hover:bg-primary-100 transition-colors">
              <Heart className="w-4 h-4" />
              관심
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function NeighborsPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("전체");
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!isLoggedIn()) { router.push("/login"); return; }
  }, [router]);

  useEffect(() => {
    if (showMessage) {
      const t = setTimeout(() => setShowMessage(false), 2000);
      return () => clearTimeout(t);
    }
  }, [showMessage]);

  if (!mounted) return null;

  const filtered = MOCK_NEIGHBORS.filter((n) => {
    const matchesSearch = n.name.includes(searchQuery) || n.bio.includes(searchQuery);
    const matchesFilter = activeFilter === "전체" || n.interests.includes(activeFilter);
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Users className="w-7 h-7 text-primary-500" />
            이웃 발견
          </h1>
          <p className="text-gray-500 mt-1">
            같은 동네, 같은 관심사를 가진 이웃과 연결되세요
          </p>
        </div>

        {/* Search & Filter */}
        <div className="mb-6 space-y-3">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all shadow-sm"
              placeholder="이름이나 소개로 검색"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <Filter className="w-4 h-4 text-gray-400 shrink-0" />
            {INTEREST_FILTERS.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeFilter === filter
                    ? "gradient-card text-white shadow-sm"
                    : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
            <div className="text-2xl font-bold text-primary-600">{MOCK_NEIGHBORS.length}</div>
            <div className="text-xs text-gray-500">내 동네 이웃</div>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
            <div className="text-2xl font-bold text-safe-600">
              {MOCK_NEIGHBORS.filter((n) => {
                const days = Math.floor((Date.now() - new Date(n.lastCheckIn).getTime()) / 86400000);
                return days === 0;
              }).length}
            </div>
            <div className="text-xs text-gray-500">오늘 체크인</div>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
            <div className="text-2xl font-bold text-orange-500">
              {Math.max(...MOCK_NEIGHBORS.map((n) => n.streak))}일
            </div>
            <div className="text-xs text-gray-500">최장 연속 기록</div>
          </div>
        </div>

        {/* Neighbor List */}
        <div className="space-y-4">
          {filtered.map((neighbor) => (
            <NeighborCard
              key={neighbor.id}
              neighbor={neighbor}
              onConnect={() => setShowMessage(true)}
            />
          ))}

          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>조건에 맞는 이웃이 없습니다</p>
            </div>
          )}
        </div>

        {/* Message Sent Toast */}
        {showMessage && (
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 animate-slide-up">
            <div className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-safe-500 text-white shadow-2xl">
              <MessageCircle className="w-5 h-5" />
              <span className="font-medium">안부 인사를 보냈습니다!</span>
            </div>
          </div>
        )}
        {/* Auto-hide message after timeout is handled via useEffect below */}
      </div>
    </div>
  );
}
