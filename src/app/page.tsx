import Navbar from "@/components/ui/Navbar";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-base-100">
      <Navbar />

      <section className="flex flex-col items-center justify-center text-center py-32 px-4">
        <div className="badge badge-outline badge-primary gap-2 mb-8 p-4">
          ✦ Practice Coding Challenges
        </div>

        <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4">
          Sharpen Your
        </h1>
        <h1 className="text-5xl md:text-6xl font-extrabold text-primary mb-8">
          Coding Skills
        </h1>

        <p className="text-base-content/70 max-w-xl mb-10 text-lg">
          ฝึกทักษะการเขียนโปรแกรมด้วยโจทย์หลากหลาย ตั้งแต่ง่ายจนถึงยาก
          พร้อมระบบตรวจคำตอบอัตโนมัติ และเรียนรู้จากวิธีทำของคนอื่น
        </p>

        <div className="flex gap-4 flex-wrap justify-center">
          <Link href="/questions" className="btn btn-primary btn-lg">
            เริ่มทำโจทย์เลย →
          </Link>
          <Link href="/categories" className="btn btn-outline btn-lg">
            ดูหมวดหมู่โจทย์
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-3 max-w-2xl mx-auto gap-6 px-4 pb-20">
        {[
          { label: "โจทย์ทั้งหมด", value: "500+" },
          { label: "ผู้ใช้งาน", value: "10K+" },
          { label: "หมวดหมู่", value: "20+" },
        ].map((stat) => (
          <div key={stat.label} className="stat bg-base-200 rounded-xl text-center">
            <div className="stat-value text-primary">{stat.value}</div>
            <div className="stat-desc">{stat.label}</div>
          </div>
        ))}
      </section>
    </main>
  );
}