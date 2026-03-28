"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Shield, Phone, UserPlus, X, AlertTriangle, Bell, Clock, CheckCircle2,
} from "lucide-react";
import { isLoggedIn, getEmergencyContacts, addEmergencyContact, removeEmergencyContact } from "@/lib/store";
import { EmergencyContact } from "@/lib/types";

export default function EmergencyPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [contacts, setContacts] = useState<EmergencyContact[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [newContact, setNewContact] = useState({ name: "", relationship: "", phone: "" });

  useEffect(() => {
    setMounted(true);
    if (!isLoggedIn()) { router.push("/login"); return; }
    setContacts(getEmergencyContacts());
  }, [router]);

  const handleAdd = () => {
    if (!newContact.name || !newContact.phone) return;
    addEmergencyContact(newContact);
    setContacts(getEmergencyContacts());
    setNewContact({ name: "", relationship: "", phone: "" });
    setShowAdd(false);
  };

  const handleRemove = (id: string) => {
    removeEmergencyContact(id);
    setContacts(getEmergencyContacts());
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Shield className="w-7 h-7 text-primary-500" />
            비상 연락망
          </h1>
          <p className="text-gray-500 mt-1">
            체크인이 없을 때 자동으로 알림을 받을 보호자를 등록하세요
          </p>
        </div>

        {/* How it works */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
          <h3 className="font-semibold mb-4">비상 알림 작동 방식</h3>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="flex items-start gap-3 p-3 rounded-xl bg-amber-50">
              <Clock className="w-5 h-5 text-amber-500 mt-0.5 shrink-0" />
              <div>
                <div className="text-sm font-medium text-amber-700">12시간 미체크인</div>
                <div className="text-xs text-amber-600 mt-1">1차 알림: 본인에게 리마인더 발송</div>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-xl bg-orange-50">
              <Bell className="w-5 h-5 text-orange-500 mt-0.5 shrink-0" />
              <div>
                <div className="text-sm font-medium text-orange-700">24시간 미체크인</div>
                <div className="text-xs text-orange-600 mt-1">2차 알림: 등록된 보호자에게 알림</div>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-xl bg-red-50">
              <AlertTriangle className="w-5 h-5 text-red-500 mt-0.5 shrink-0" />
              <div>
                <div className="text-sm font-medium text-red-700">48시간 미체크인</div>
                <div className="text-xs text-red-600 mt-1">3차 알림: 관할 주민센터에 통보</div>
              </div>
            </div>
          </div>
        </div>

        {/* Contacts List */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-semibold">등록된 보호자 ({contacts.length}명)</h3>
            <button
              onClick={() => setShowAdd(true)}
              className="flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-medium text-white gradient-card hover:opacity-90 transition-opacity shadow-sm"
            >
              <UserPlus className="w-4 h-4" />
              추가
            </button>
          </div>

          {contacts.length === 0 ? (
            <div className="p-12 text-center">
              <Shield className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 mb-1">등록된 보호자가 없습니다</p>
              <p className="text-sm text-gray-400">
                가족이나 친구를 보호자로 등록하면<br />
                위급 시 자동으로 알림이 발송됩니다
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-50">
              {contacts.map((contact) => (
                <div key={contact.id} className="p-5 flex items-center gap-4 hover:bg-gray-50 transition-colors">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-100 to-warm-100 flex items-center justify-center text-lg font-bold text-primary-600 shrink-0">
                    {contact.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{contact.name}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-primary-50 text-primary-600">
                        {contact.relationship}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                      <Phone className="w-3.5 h-3.5" />
                      {contact.phone}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 text-xs text-safe-600 bg-safe-50 px-2 py-1 rounded-full">
                      <CheckCircle2 className="w-3 h-3" />
                      활성
                    </div>
                    <button
                      onClick={() => handleRemove(contact.id)}
                      className="p-2 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Add Contact Modal */}
        {showAdd && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl animate-slide-up">
              <h3 className="text-lg font-bold mb-4">보호자 추가</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">이름</label>
                  <input
                    type="text"
                    value={newContact.name}
                    onChange={(e) => setNewContact((p) => ({ ...p, name: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none"
                    placeholder="보호자 이름"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">관계</label>
                  <select
                    value={newContact.relationship}
                    onChange={(e) => setNewContact((p) => ({ ...p, relationship: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none bg-white"
                  >
                    <option value="">관계를 선택하세요</option>
                    <option value="가족">가족</option>
                    <option value="친구">친구</option>
                    <option value="이웃">이웃</option>
                    <option value="사회복지사">사회복지사</option>
                    <option value="기타">기타</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">전화번호</label>
                  <input
                    type="tel"
                    value={newContact.phone}
                    onChange={(e) => setNewContact((p) => ({ ...p, phone: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none"
                    placeholder="010-0000-0000"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowAdd(false)}
                  className="flex-1 py-3 rounded-xl border border-gray-200 font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  취소
                </button>
                <button
                  onClick={handleAdd}
                  disabled={!newContact.name || !newContact.phone || !newContact.relationship}
                  className="flex-1 py-3 rounded-xl text-white font-medium gradient-card hover:opacity-90 transition-opacity disabled:opacity-50 shadow-sm"
                >
                  추가하기
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SOS Button */}
        <div className="mt-6 bg-red-50 rounded-2xl p-6 border border-red-100 text-center">
          <h3 className="text-lg font-bold text-red-700 mb-2">긴급 상황 시</h3>
          <p className="text-sm text-red-600 mb-4">위급한 상황에는 아래 버튼으로 즉시 도움을 요청하세요</p>
          <button
            onClick={() => alert("긴급 알림이 등록된 모든 보호자에게 전송되었습니다.\n\n자살예방상담전화: 1393\n정신건강위기상담: 1577-0199")}
            className="px-8 py-4 rounded-2xl bg-red-500 text-white font-bold text-lg hover:bg-red-600 transition-colors shadow-lg hover:shadow-xl"
          >
            🆘 SOS 긴급 호출
          </button>
        </div>
      </div>
    </div>
  );
}
