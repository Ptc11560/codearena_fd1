import Navbar from "@/components/ui/Navbar";
import Link from "next/link";

const MOCK_CATEGORIES = [
  { id: 1, name: "Array", description: "โจทย์เกี่ยวกับ Array และการจัดการข้อมูลในรูปแบบ Array", count: 45, icon: "📊" },
  { id: 2, name: "String", description: "โจทย์เกี่ยวกับการจัดการ String และ Text Processing", count: 38, icon: "📝" },
  { id: 3, name: "Stack", description: "โจทย์ที่ใช้ Stack เป็นโครงสร้างข้อมูลหลัก", count: 22, icon: "📚" },
  { id: 4, name: "Dynamic Programming", description: "โจทย์ที่แก้ด้วยเทคนิค DP แบ่งปัญหาย่อย", count: 60, icon: "🧠" },
  { id: 5, name: "Graph", description: "โจทย์เกี่ยวกับ Graph, BFS, DFS และ Shortest Path", count: 33, icon: "🕸️" },
  { id: 6, name: "Binary Search", description: "โจทย์ที่ใช้เทคนิค Binary Search", count: 18, icon: "🔍" },
  { id: 7, name: "Tree", description: "โจทย์เกี่ยวกับ Binary Tree, BST และ Tree Traversal", count: 41, icon: "🌳" },
  { id: 8, name: "Sorting", description: "โจทย์เกี่ยวกับการเรียงลำดับข้อมูล", count: 15, icon: "🔢" },
];

export default function CategoriesPage() {
  return (
    <main className="min-h-screen bg-base-100">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">หมวดหมู่โจทย์</h1>
          <p className="text-base-content/50 mt-2">เลือกหมวดหมู่ที่อยากฝึกทักษะ</p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MOCK_CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/questions?category=${cat.name}`}
              className="card bg-base-200 hover:bg-base-300 border border-base-300 hover:border-primary transition-all cursor-pointer"
            >
              <div className="card-body gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{cat.icon}</span>
                  <span className="badge badge-outline badge-primary">{cat.count} โจทย์</span>
                </div>
                <h2 className="card-title text-white">{cat.name}</h2>
                <p className="text-base-content/50 text-sm leading-relaxed">
                  {cat.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Summary */}
        <div className="mt-10 bg-base-200 rounded-xl p-6 flex gap-8 justify-center">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{MOCK_CATEGORIES.length}</div>
            <div className="text-base-content/50 text-sm">หมวดหมู่</div>
          </div>
          <div className="divider divider-horizontal"></div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">
              {MOCK_CATEGORIES.reduce((sum, c) => sum + c.count, 0)}
            </div>
            <div className="text-base-content/50 text-sm">โจทย์ทั้งหมด</div>
          </div>
        </div>
      </div>
    </main>
  );
}