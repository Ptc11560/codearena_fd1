"use client";

import { useState } from "react";
import Link from "next/link";

export default function SignInPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="min-h-screen bg-base-100 flex items-center justify-center px-4">
      <div className="card bg-base-200 w-full max-w-md shadow-xl">
        <div className="card-body gap-6">

          {/* Logo */}
          <div className="flex items-center gap-2 justify-center">
            <div className="bg-primary rounded p-1">
              <span className="text-white font-bold text-sm">&lt;/&gt;</span>
            </div>
            <span className="text-white font-bold text-xl">CodeArena</span>
          </div>

          <h2 className="text-2xl font-bold text-center">เข้าสู่ระบบ</h2>

          {/* Form */}
          <div className="flex flex-col gap-4">
            <label className="form-control w-full">
              <div className="label">
                <span className="label-text">Email</span>
              </div>
              <input
                type="email"
                placeholder="example@email.com"
                className="input input-bordered w-full"
              />
            </label>

            <label className="form-control w-full">
              <div className="label">
                <span className="label-text">Password</span>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="input input-bordered w-full pr-12"
                />
                <button
                  type="button"
                  className="absolute right-3 top-3 text-base-content/50 hover:text-base-content"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </label>

            <button className="btn btn-primary w-full mt-2">
              เข้าสู่ระบบ
            </button>
          </div>

          <p className="text-center text-sm text-base-content/60">
            ยังไม่มีบัญชี?{" "}
            <Link href="/signup" className="text-primary hover:underline">
              สมัครสมาชิก
            </Link>
          </p>

        </div>
      </div>
    </main>
  );
}