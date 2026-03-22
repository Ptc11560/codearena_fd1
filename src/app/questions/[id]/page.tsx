"use client";

import { useState } from "react";
import Navbar from "@/components/ui/Navbar";
import Link from "next/link";

// ---------- Types ----------
type Tab = "question" | "submit" | "history" | "my-history";

// ---------- Mock Data ----------
const MOCK_QUESTION = {
  id: 1,
  code: "Q001",
  title: "Two Sum",
  difficulty: "Easy",
  category: "Array",
  tags: ["Array", "Hash Table"],
  description: `Given an array of integers \`nums\` and an integer \`target\`, return indices of the two numbers such that they add up to target.

You may assume that each input would have exactly one solution, and you may not use the same element twice.`,
  constraints: `2 ≤ nums.length ≤ 10^4
-10^9 ≤ nums[i] ≤ 10^9
-10^9 ≤ target ≤ 10^9`,
  timeLimit: "1000ms",
  memoryLimit: "256KB",
  expectedComplexity: "O(n)",
};

const MOCK_HISTORY = [
  { id: 1, user: "john_doe", score: 100, time: "245ms", submittedAt: "2026-03-22 10:30" },
  { id: 2, user: "jane_smith", score: 80, time: "380ms", submittedAt: "2026-03-22 09:15" },
  { id: 3, user: "dev_master", score: 100, time: "198ms", submittedAt: "2026-03-21 22:00" },
];

const MOCK_MY_HISTORY = [
  { id: 1, score: 60, time: "520ms", submittedAt: "2026-03-20 14:00", status: "Wrong Answer" },
  { id: 2, score: 100, time: "245ms", submittedAt: "2026-03-22 10:30", status: "Accepted" },
];

// ---------- Difficulty Badge ----------
const difficultyClass: Record<string, string> = {
  Easy: "badge badge-success badge-sm",
  Medium: "badge badge-warning badge-sm",
  Hard: "badge badge-error badge-sm",
};

// ---------- Page ----------
export default function QuestionDetailPage() {
  const [activeTab, setActiveTab] = useState<Tab>("question");
  const [code, setCode] = useState(`def solution(nums, target):
    # เขียน code ของคุณที่นี่
    pass`);

  const q = MOCK_QUESTION;

  return (
    <main className="min-h-screen bg-base-100">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 text-base-content/40 text-sm mb-2">
            <Link href="/questions" className="hover:text-primary">Questions</Link>
            <span>/</span>
            <span>{q.code}</span>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl font-bold text-white">{q.title}</h1>
            <span className={difficultyClass[q.difficulty]}>{q.difficulty}</span>
            <span className="badge badge-outline badge-sm">{q.category}</span>
            {q.tags.map((tag) => (
              <span key={tag} className="badge badge-ghost badge-xs">{tag}</span>
            ))}
          </div>
          <div className="flex gap-4 mt-2 text-xs text-base-content/40">
            <span>⏱ Time: {q.timeLimit}</span>
            <span>💾 Memory: {q.memoryLimit}</span>
            <span>📈 Expected: {q.expectedComplexity}</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="tabs tabs-bordered mb-6">
          {[
            { key: "question", label: "คำถาม" },
            { key: "submit", label: "ส่งคำตอบ" },
            { key: "history", label: "ประวัติคำตอบ" },
            { key: "my-history", label: "ประวัติของฉัน" },
          ].map((tab) => (
            <button
              key={tab.key}
              className={`tab ${activeTab === tab.key ? "tab-active" : ""}`}
              onClick={() => setActiveTab(tab.key as Tab)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ===== Tab: คำถาม ===== */}
        {activeTab === "question" && (
          <div className="bg-base-200 rounded-xl p-6 flex flex-col gap-6">
            <div>
              <h2 className="font-semibold text-white mb-3">โจทย์</h2>
              <p className="text-base-content/80 whitespace-pre-line leading-relaxed">
                {q.description}
              </p>
            </div>

            <div>
              <h2 className="font-semibold text-white mb-3">ตัวอย่าง</h2>
              <div className="bg-base-300 rounded-lg p-4 font-mono text-sm">
                <p className="text-base-content/60">Input:  nums = [2,7,11,15], target = 9</p>
                <p className="text-base-content/60">Output: [0,1]</p>
                <p className="text-success/80 text-xs mt-1">// nums[0] + nums[1] = 2 + 7 = 9</p>
              </div>
            </div>

            <div>
              <h2 className="font-semibold text-white mb-3">Constraints</h2>
              <pre className="bg-base-300 rounded-lg p-4 text-sm text-base-content/70 whitespace-pre-wrap">
                {q.constraints}
              </pre>
            </div>

            <button
              className="btn btn-primary w-fit"
              onClick={() => setActiveTab("submit")}
            >
              ไปส่งคำตอบ →
            </button>
          </div>
        )}

        {/* ===== Tab: ส่งคำตอบ ===== */}
        {activeTab === "submit" && (
          <div className="flex flex-col gap-4">
            <div className="bg-base-200 rounded-xl p-6">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-semibold text-white">Code Editor</h2>
                <select className="select select-bordered select-sm">
                  <option>Python</option>
                  <option>JavaScript</option>
                  <option>C++</option>
                </select>
              </div>
              <textarea
                className="w-full h-64 bg-base-300 rounded-lg p-4 font-mono text-sm text-base-content resize-none focus:outline-none focus:ring-1 focus:ring-primary"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                spellCheck={false}
              />
            </div>

            <div className="flex gap-3 justify-end">
              <button className="btn btn-outline btn-sm">ทดสอบ</button>
              <button className="btn btn-primary">ส่งคำตอบ</button>
            </div>
          </div>
        )}

        {/* ===== Tab: ประวัติคำตอบ ===== */}
        {activeTab === "history" && (
          <div className="overflow-x-auto rounded-xl border border-base-300">
            <table className="table table-zebra w-full">
              <thead>
                <tr className="text-base-content/60 text-sm">
                  <th>ผู้ใช้</th>
                  <th>คะแนน</th>
                  <th>เวลา</th>
                  <th>ส่งเมื่อ</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_HISTORY.map((h) => (
                  <tr key={h.id} className="hover">
                    <td className="font-medium">{h.user}</td>
                    <td>
                      <span className={h.score === 100 ? "text-success font-bold" : "text-warning"}>
                        {h.score}
                      </span>
                    </td>
                    <td className="text-sm text-base-content/60">{h.time}</td>
                    <td className="text-sm text-base-content/40">{h.submittedAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ===== Tab: ประวัติของฉัน ===== */}
        {activeTab === "my-history" && (
          <div className="overflow-x-auto rounded-xl border border-base-300">
            <table className="table table-zebra w-full">
              <thead>
                <tr className="text-base-content/60 text-sm">
                  <th>#</th>
                  <th>สถานะ</th>
                  <th>คะแนน</th>
                  <th>เวลา</th>
                  <th>ส่งเมื่อ</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_MY_HISTORY.map((h, i) => (
                  <tr key={h.id} className="hover">
                    <td className="text-base-content/40">{i + 1}</td>
                    <td>
                      <span className={`badge badge-sm ${h.status === "Accepted" ? "badge-success" : "badge-error"}`}>
                        {h.status}
                      </span>
                    </td>
                    <td>
                      <span className={h.score === 100 ? "text-success font-bold" : "text-warning"}>
                        {h.score}
                      </span>
                    </td>
                    <td className="text-sm text-base-content/60">{h.time}</td>
                    <td className="text-sm text-base-content/40">{h.submittedAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </main>
  );
}