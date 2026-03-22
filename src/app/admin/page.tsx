import Link from "next/link";

const stats = [
  { label: "โจทย์ทั้งหมด", value: "124", icon: "📝" },
  { label: "ผู้ใช้งาน", value: "1,240", icon: "👥" },
  { label: "Admin", value: "5", icon: "🛡️" },
  { label: "ทำสำเร็จแล้ว", value: "3,892", icon: "✅" },
];

const topQuestions = [
  { code: "Q001", title: "Two Sum", attempts: 1240 },
  { code: "Q004", title: "Valid Parentheses", attempts: 2100 },
  { code: "Q002", title: "Longest Substring", attempts: 890 },
  { code: "Q003", title: "Median of Two Sorted Arrays", attempts: 320 },
  { code: "Q005", title: "Merge Two Sorted Lists", attempts: 780 },
];

const menuItems = [
  { label: "หมวดหมู่", href: "/admin/categories", icon: "📂" },
  { label: "แท็ก", href: "/admin/tags", icon: "🏷️" },
  { label: "โจทย์", href: "/admin/questions", icon: "📝" },
  { label: "ผู้ใช้งาน", href: "/admin/users", icon: "👥" },
  { label: "รายงาน", href: "/admin/reports", icon: "📊" },
];

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-base-100 flex">

      {/* Sidebar */}
      <aside className="w-64 bg-base-200 min-h-screen p-4 flex flex-col gap-2">
        <Link href="/" className="flex items-center gap-2 mb-6 px-2">
          <div className="bg-primary rounded p-1">
            <span className="text-white font-bold text-sm">&lt;/&gt;</span>
          </div>
          <span className="text-white font-bold text-lg">CodeArena</span>
        </Link>

        <p className="text-base-content/40 text-xs px-2 mb-1">MENU</p>
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-base-300 text-base-content/70 hover:text-white transition-colors"
          >
            <span>{item.icon}</span>
            <span className="text-sm">{item.label}</span>
          </Link>
        ))}
      </aside>

      {/* Main */}
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold text-white mb-8">Dashboard</h1>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((s) => (
            <div key={s.label} className="stat bg-base-200 rounded-xl">
              <div className="stat-figure text-2xl">{s.icon}</div>
              <div className="stat-title text-xs">{s.label}</div>
              <div className="stat-value text-primary text-2xl">{s.value}</div>
            </div>
          ))}
        </div>

        {/* Top Questions */}
        <div className="bg-base-200 rounded-xl p-6">
          <h2 className="text-lg font-bold mb-4">โจทย์ยอดนิยม 5 อันดับ</h2>
          <table className="table w-full">
            <thead>
              <tr className="text-base-content/50 text-sm">
                <th>อันดับ</th>
                <th>รหัส</th>
                <th>ชื่อโจทย์</th>
                <th>จำนวนผู้ทำ</th>
              </tr>
            </thead>
            <tbody>
              {topQuestions.map((q, i) => (
                <tr key={q.code} className="hover">
                  <td className="text-base-content/40 font-bold">#{i + 1}</td>
                  <td className="text-base-content/50 text-sm">{q.code}</td>
                  <td className="font-medium">{q.title}</td>
                  <td className="text-primary font-semibold">{q.attempts.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

    </div>
  );
}