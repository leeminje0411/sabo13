"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { formatDateTime } from "@/lib/formatDate";

type PostRow = {
  id: string;
  title: string;
  created_at: string;
  updated_at: string | null;
  author_id: string | null;
};

type UserPublic = { id: string; name: string | null; username: string };

export default function Projects() {
  const [posts, setPosts] = useState<PostRow[]>([]);
  const [usersById, setUsersById] = useState<Record<string, UserPublic>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data: postData, error: postError } = await supabase
          .from("posts")
          .select("id,title,created_at,updated_at,author_id")
          .order("created_at", { ascending: false })
          .limit(3);

        if (postError) throw postError;
        const fetchedPosts = (postData ?? []) as PostRow[];
        if (!cancelled) setPosts(fetchedPosts);

        const authorIds = Array.from(
          new Set(fetchedPosts.map((p) => p.author_id).filter(Boolean) as string[])
        );
        if (authorIds.length === 0) {
          if (!cancelled) setUsersById({});
          return;
        }

        const { data: userData, error: userError } = await supabase
          .from("users")
          .select("id,name,username")
          .in("id", authorIds);

        if (userError) throw userError;
        const map: Record<string, UserPublic> = {};
        for (const u of (userData ?? []) as UserPublic[]) map[u.id] = u;
        if (!cancelled) setUsersById(map);
      } catch (err: any) {
        if (!cancelled) setError(err.message ?? "목록을 불러오지 못했습니다.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    run();
    return () => {
      cancelled = true;
    };
  }, []);

  const items = useMemo(() => posts, [posts]);

  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              최근 프로젝트
            </h2>
            <p className="mt-2 max-w-2xl text-slate-600">
              최근에 작성된 게시글 3개를 미리 보여줍니다.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            전체 보기 →
          </Link>
        </div>

        {loading ? (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-6 py-10 text-sm text-slate-600">
            불러오는 중...
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-6 py-10 text-sm text-red-600">
            {error}
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-6 py-10 text-sm text-slate-600">
            아직 게시글이 없습니다.
          </div>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((p) => {
              const authorUser = p.author_id ? usersById[p.author_id] : undefined;
              const author = authorUser?.name ?? authorUser?.username ?? "알 수 없음";
              return (
                <li key={p.id}>
                  <Link
                    href={`/projects/${p.id}`}
                    className="group block h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg"
                  >
                    <h3 className="line-clamp-2 text-lg font-semibold tracking-tight text-slate-900 group-hover:text-indigo-700">
                      {p.title}
                    </h3>
                    <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-600">
                      <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1">
                        작성자: {author}
                      </span>
                      <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1">
                        {formatDateTime(p.created_at)}
                      </span>
                    </div>
                    <div className="mt-6 flex items-center justify-end text-sm font-medium text-slate-600 group-hover:text-indigo-700">
                      자세히 보기 →
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}

