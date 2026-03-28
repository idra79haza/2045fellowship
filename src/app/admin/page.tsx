"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard, Users, Bell, AlertTriangle, TrendingUp,
  MapPin, Heart, Shield, Activity,
} from "lucide-react";
import { isLoggedIn } from "@/lib/store";
import { MOCK_DISTRICT_STATS } from "@/lib/mockData";
import { MOOD_COLORS, MoodLevel } from "@/lib/types";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie, Legend,
} from "recharts";

export default function AdminPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!isLoggedIn()) { router.push("/login"); return; }
  }, [router]);

  if (!mounted) return null;

  const stats = MOCK_DISTRICT_STATS;
  const totalUsers = stats.reduce((s, d) => s + d.totalUsers, 0);
  const totalCheckedIn = stats.reduce((s, d) => s + d.checkedInToday, 0);
  const totalMissed = stats.reduce((s, d) => s + d.missedToday, 0);
  const totalAlerts = stats.reduce((s, d) => s + d.alertsSent, 0);
  const overallRate = Math.round((totalCheckedIn / totalUsers) * 100);

  const barData = stats.map((d) => ({
    district: d.district.replace("구", ""),
    체크인: d.checkedInToday,
    미체크인: d.missedToday,
  }));

  const pieData = [
    { name: "체크인 완료", value: totalCheckedIn, fill: "#10B981" },
    { name: "미체크인", value: totalMissed, fill: "#EF4444" },
  ];

  const alertDistricts = stats
    .filter((d) => d.alertsSent > 15)
    .sort((a, b) => b.alertsSent - a.alertsSent);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <LayoutDashboard className="w-7 h-7 text-primary-500" />
            지역 돌봄 대시보드
          </h1>
          <p className="text-gray-500 mt-1">
            서울시 전체 안부 현황을 실시간으로 모니터링합니다
          </p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-5 h-5 text-blue-500" />
              <span className="text-sm text-gray-500">전체 이용자</span>
            </div>
            <div className="text-2xl font-bold">{totalUsers.toLocaleString()}</div>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <Heart className="w-5 h-5 text-safe-500" />
              <span className="text-sm text-gray-500">오늘 체크인</span>
            </div>
            <div className="text-2xl font-bold text-safe-600">{totalCheckedIn.toLocaleString()}</div>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-5 h-5 text-red-500" />
              <span className="text-sm text-gray-500">미체크인</span>
            </div>
            <div className="text-2xl font-bold text-red-500">{totalMissed.toLocaleString()}</div>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <Bell className="w-5 h-5 text-amber-500" />
              <span className="text-sm text-gray-500">발송된 알림</span>
            </div>
            <div className="text-2xl font-bold text-amber-600">{totalAlerts}</div>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-primary-500" />
              <span className="text-sm text-gray-500">체크인율</span>
            </div>
            <div className="text-2xl font-bold text-primary-600">{overallRate}%</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* District Bar Chart */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary-500" />
              자치구별 체크인 현황
            </h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData}>
                  <XAxis dataKey="district" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#9CA3AF" }} />
                  <Tooltip />
                  <Bar dataKey="체크인" stackId="a" fill="#10B981" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="미체크인" stackId="a" fill="#FCA5A5" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pie Chart */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary-500" />
              오늘의 체크인 현황
            </h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="45%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {pieData.map((entry, i) => (
                      <Cell key={i} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Legend
                    verticalAlign="bottom"
                    formatter={(value) => <span className="text-sm text-gray-600">{value}</span>}
                  />
                  <Tooltip formatter={(value) => [`${Number(value).toLocaleString()}명`]} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* District Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-bold flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary-500" />
              자치구별 상세 현황
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left p-4 font-medium text-gray-500">자치구</th>
                  <th className="text-right p-4 font-medium text-gray-500">이용자</th>
                  <th className="text-right p-4 font-medium text-gray-500">체크인</th>
                  <th className="text-right p-4 font-medium text-gray-500">미체크인</th>
                  <th className="text-right p-4 font-medium text-gray-500">체크인율</th>
                  <th className="text-right p-4 font-medium text-gray-500">알림</th>
                  <th className="text-right p-4 font-medium text-gray-500">평균기분</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {stats.map((d) => {
                  const rate = Math.round((d.checkedInToday / d.totalUsers) * 100);
                  const moodRound = Math.round(d.avgMood) as MoodLevel;
                  return (
                    <tr key={d.district} className="hover:bg-gray-50 transition-colors">
                      <td className="p-4 font-medium">{d.district}</td>
                      <td className="p-4 text-right">{d.totalUsers.toLocaleString()}</td>
                      <td className="p-4 text-right text-safe-600 font-medium">{d.checkedInToday.toLocaleString()}</td>
                      <td className="p-4 text-right">
                        <span className={d.missedToday > 150 ? "text-red-500 font-medium" : "text-gray-600"}>
                          {d.missedToday}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <div className="w-16 bg-gray-100 rounded-full h-1.5">
                            <div
                              className="h-1.5 rounded-full"
                              style={{
                                width: `${rate}%`,
                                backgroundColor: rate > 85 ? "#10B981" : rate > 75 ? "#F59E0B" : "#EF4444",
                              }}
                            />
                          </div>
                          <span className="font-medium">{rate}%</span>
                        </div>
                      </td>
                      <td className="p-4 text-right">
                        {d.alertsSent > 20 ? (
                          <span className="inline-flex items-center gap-1 text-red-500 font-medium">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            {d.alertsSent}
                          </span>
                        ) : (
                          d.alertsSent
                        )}
                      </td>
                      <td className="p-4 text-right">
                        <span style={{ color: MOOD_COLORS[moodRound] }}>
                          {d.avgMood.toFixed(1)}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Alert Section */}
        {alertDistricts.length > 0 && (
          <div className="mt-6 bg-red-50 rounded-2xl p-6 border border-red-100">
            <h3 className="font-bold text-red-700 flex items-center gap-2 mb-3">
              <AlertTriangle className="w-5 h-5" />
              주의 필요 지역
            </h3>
            <div className="space-y-2">
              {alertDistricts.map((d) => (
                <div key={d.district} className="flex items-center justify-between bg-white rounded-xl p-3 border border-red-100">
                  <span className="font-medium">{d.district}</span>
                  <span className="text-sm text-red-600">
                    미체크인 {d.missedToday}명 · 알림 {d.alertsSent}건 발송됨
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
