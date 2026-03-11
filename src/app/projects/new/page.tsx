"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

type UserInfo = {
  id: string;
  username: string;
  name: string | null;
  role: string | null;
};

export default function NewProjectPostPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserInfo | null>(null);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem("user");
    if (!stored) {
      router.replace("/auth/login");
      return;
    }
    try {
      setUser(JSON.parse(stored));
    } catch {
      router.replace("/auth/login");
    }
  }, [router]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setError(null);
    setLoading(true);
    try {
      const { data, error: insertError } = await supabase
        .from("posts")
        .insert({
          title,
          content,
          author_id: user.id,
        })
        .select("id")
        .single();

      if (insertError) throw insertError;
      router.push(`/projects/${data.id}`);
    } catch (err: any) {
      setError(err.message ?? "저장 중 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-3xl px-6 pt-28 pb-16">
        <div className="mb-8 flex items-center justify-between gap-4">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">글 쓰기</h1>
          <Link href="/projects" className="text-sm font-medium text-slate-600 hover:text-slate-900">
            ← 목록으로
          </Link>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
        >
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">제목</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              placeholder="제목을 입력하세요"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">내용</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              rows={10}
              className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              placeholder="내용을 입력하세요"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              취소
            </Link>
            <button
              type="submit"
              disabled={loading || !user}
              className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:opacity-60"
            >
              {loading ? "저장 중..." : "등록"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

