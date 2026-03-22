import Link from "next/link";

export default function Navbar() {
  return (
    <div className="navbar bg-base-100 border-b border-base-300 px-6">
      <div className="flex-1">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-primary rounded p-1">
            <span className="text-white font-bold text-sm">&lt;/&gt;</span>
          </div>
          <span className="text-white font-bold text-lg">CodeArena</span>
        </Link>
      </div>

      <div className="flex-none hidden md:flex">
        <ul className="menu menu-horizontal gap-1">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/questions">Questions</Link></li>
          <li><Link href="/categories">Categories</Link></li>
          <li><Link href="/admin">Admin</Link></li>
        </ul>
      </div>

      {/* เพิ่มปุ่ม Sign In */}
      <div className="flex-none ml-4 gap-2 flex">
        <Link href="/signin" className="btn btn-ghost btn-sm">
          เข้าสู่ระบบ
        </Link>
        <Link href="/signup" className="btn btn-primary btn-sm">
          สมัครสมาชิก
        </Link>
      </div>
    </div>
  );
}