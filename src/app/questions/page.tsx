"use client";

import { useState } from "react";
import Navbar from "@/components/ui/Navbar";
import Link from "next/link";

type Difficulty = "Easy" | "Medium" | "Hard";

interface Question {
  id: number;
  code: string;
  title: string;
  category: string;
  tags: string[];
  difficulty: Difficulty;
  totalAttempts: number;
  myScore: number | null;
}

const MOCK_QUESTIONS: Question[] = [
  { id: 1, code: "Q001", title: "Two Sum", category: "Array", tags: ["Array", "Hash Table"], difficulty: "Easy", totalAttempts: 1240, myScore: 100 },
  { id: 2, code: "Q002", title: "Longest Substring Without Repeating Characters", category: "String", tags: ["String", "Sliding Window"], difficulty: "Medium", totalAttempts: 890, myScore: null },
  { id: 3, code: "Q003", title: "Median of Two Sorted Arrays", category: "Array", tags: ["Array", "Binary Search"], difficulty: "Hard", totalAttempts: 320, myScore: 60 },
  { id: 4, code: "Q004", title: "Valid Parentheses", category: "Stack", tags: ["Stack", "String"], difficulty: "Easy", totalAttempts: 2100, myScore: null },
];

const difficultyClass: Record<Difficulty, string> = {
  Easy: "badge badge-success badge-sm",
  Medium: "badge badge-warning badge-sm",
  Hard: "badge badge-error badge-sm",
};

export default function QuestionsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [difficulty, setDifficulty] = useState("all");

  const filtered = MOCK_QUESTIONS.filter((q) => {
    const matchSearch = q.title.toLowerCase().includes(search.toLowerCase()) || q.code.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "all" || q.category === category;
    const matchDiff = difficulty === "all" || q.difficulty === difficulty;
    return matchSearch && matchCategory && matchDiff;
  });

  return (
    <main className="min-h-screen bg-base-100">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold text-white mb-8">โจทย์ทั้งหมด</h1>

        {/* Filter */}
        <div className="flex flex-wrap gap-3 mb-6">
          <input
            type="text"
            placeholder="ค้นหาชื่อหรือรหัสโจทย์..."
            className="input input-bordered flex-1 min-w-[200px]"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select className="select select-bordered" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="all">ทุกหมวดหมู่</option>
            <option value="Array">Array</option>
            <option value="String">String</option>
            <option value="Stack">Stack</option>
          </select>
          <select className="select select-bordered" value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
            <option value="all">ทุกระดับ</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-xl border border-base-300">
          <table className="table table-zebra w-full">
            <thead>
              <tr className="text-base-content/60 text-sm">
                <th>รหัส</th>
                <th>ชื่อโจทย์</th>
                <th>หมวดหมู่</th>
                <th>Tags</th>
                <th>ระดับ</th>
                <th>ผู้ทำ</th>
                <th>คะแนนของฉัน</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((q) => (
                <tr key={q.id} className="hover cursor-pointer">
                  <td className="text-base-content/50 text-sm">{q.code}</td>
                  <td>
                    <Link href={`/questions/${q.id}`} className="text-primary hover:underline font-medium">
                      {q.title}
                    </Link>
                  </td>
                  <td className="text-sm">{q.category}</td>
                  <td>
                    <div className="flex flex-wrap gap-1">
                      {q.tags.map((tag) => (
                        <span key={tag} className="badge badge-outline badge-xs">{tag}</span>
                      ))}
                    </div>
                  </td>
                  <td><span className={difficultyClass[q.difficulty]}>{q.difficulty}</span></td>
                  <td className="text-sm">{q.totalAttempts.toLocaleString()}</td>
                  <td>
                    {q.myScore !== null
                      ? <span className="text-success font-semibold">{q.myScore}</span>
                      : <span className="text-base-content/30 text-sm">—</span>
                    }
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center text-base-content/40 py-10">ไม่พบโจทย์ที่ค้นหา</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <p className="text-base-content/40 text-sm mt-4">แสดง {filtered.length} จาก {MOCK_QUESTIONS.length} โจทย์</p>
      </div>
    </main>
  );
}