import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { useAuth } from '../contexts/AuthContext';

const API_URL = import.meta.env.VITE_API_URL;

export default function Article() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [article, setArticle] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // APIから記事の詳細を取得
  useEffect(() => {
    setIsLoading(true);
    setError(null);

    const controller = new AbortController();

    fetch(`${API_URL}/articles/${id}`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error('記事の取得に失敗しました');
        }

        return res.json();
      })
      .then((data) => setArticle(data))
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, [id]);

  // 記事の削除処理
  const handleDelete = async () => {
    if (!user || user.name !== article?.author || isDeleting) {
      return;
    }

    if (!window.confirm('この記事を削除しますか？')) {
      return;
    }

    setIsDeleting(true);

    try {
      const res = await fetch(
        `${API_URL}/articles/${id}`,
        {
          method: 'DELETE',
        }
      );

      if (!res.ok) {
        throw new Error('削除に失敗しました');
      }

      navigate('/');
    } catch (err) {
      alert(err.message);
    } finally {
      setIsDeleting(false);
    }
  };

  // 読み込み中
  if (isLoading) {
    return (
      <div className="py-16 text-center text-pink-700">
        <p className="mb-3 animate-pulse text-3xl">
          ♡
        </p>
        <p>記事を読み込み中...</p>
      </div>
    );
  }

  // エラー・記事が存在しない場合
  if (error || !article) {
    return (
      <div
        role="alert"
        className="rounded-3xl border border-pink-200 bg-white p-8 text-center shadow-sm"
      >
        <p className="mb-4 text-4xl text-pink-300">
          ♡
        </p>

        <p className="font-semibold text-rose-800">
          {error || '記事が見つかりません'}
        </p>

        <Link
          to="/"
          className="mt-6 inline-block rounded-full bg-pink-100 px-6 py-3 text-sm font-medium text-pink-800 hover:bg-pink-200"
        >
          ← 記事一覧に戻る
        </Link>
      </div>
    );
  }

  // 投稿者本人かどうかを判定
  const isOwner = user && user.name === article.author;

  return (
    <div className="min-h-screen rounded-3xl bg-pink-50 p-4 md:p-6">

      {/* 一覧に戻るボタン */}
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white px-5 py-3 text-sm font-semibold text-pink-800 shadow-sm transition hover:-translate-y-0.5 hover:bg-pink-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
      >
        ← 記事一覧に戻る
      </Link>

      <article className="overflow-hidden rounded-3xl border border-pink-100 bg-white shadow-sm">

        {/* 記事ヘッダー */}
        <header className="relative overflow-hidden border-b border-pink-100 bg-gradient-to-br from-pink-100 via-rose-100 to-amber-50 p-6 md:p-10">

          {/* 天使の羽の背景装飾 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-4 top-4 w-40 opacity-60 md:right-2 md:w-56"
          >
            <svg
              viewBox="0 0 64 48"
              className="h-auto w-full"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g fill="#ec4899" opacity="0.22">
                <path
                  d="M23 23 C14 21 7 14 3 7 C2 18 6 25 13 28 C8 27 5 25 3 23 C5 31 11 34 17 34 C13 35 11 34 9 33 C13 40 21 38 26 31Z"
                />

                <path
                  d="M23 23 C14 21 7 14 3 7 C2 18 6 25 13 28 C8 27 5 25 3 23 C5 31 11 34 17 34 C13 35 11 34 9 33 C13 40 21 38 26 31Z"
                  transform="translate(64 0) scale(-1 1)"
                />
              </g>

              <path
                d="M32 42 C26 36 19 29 19 21 C19 12 28 11 32 18 C36 11 45 12 45 21 C45 29 38 36 32 42Z"
                fill="none"
                stroke="#ec4899"
                strokeWidth="1.2"
                opacity="0.35"
              />

              <path
                d="M32 0 Q32 7 39 7 Q32 7 32 14 Q32 7 25 7 Q32 7 32 0Z"
                fill="#c9a46c"
              />

              <circle cx="12" cy="5" r="1" fill="#c9a46c" />
              <circle cx="52" cy="5" r="1" fill="#c9a46c" />
            </svg>
          </div>

          <div className="relative">

            <p className="mb-4 text-xs font-semibold tracking-widest text-pink-800">
              ✦ KNOWLEDGE ARTICLE
            </p>

            {/* 記事タイトル */}
            <h1 className="mb-6 break-words text-2xl font-bold leading-relaxed text-pink-900 md:text-4xl">
              {article.title}
            </h1>

            {/* 投稿者と作成日 */}
            <div className="flex flex-wrap items-center gap-3">

              <span className="rounded-full border border-pink-200 bg-white/80 px-4 py-2 text-sm font-medium text-pink-800">
                ♡ {article.author}
              </span>

              <span className="rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-medium text-amber-800">
                ✦ {article.createdAt}
              </span>

            </div>

            {/* 投稿者本人だけに表示 */}
            {isOwner && (
              <div className="mt-6 flex flex-wrap gap-3">

                <Link
                  to={`/edit/${article.id}`}
                  className="rounded-full bg-gradient-to-r from-pink-700 to-rose-600 px-6 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
                >
                  ✎ 編集
                </Link>

                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="rounded-full border border-rose-300 bg-white px-6 py-3 text-sm font-semibold text-rose-700 transition hover:bg-rose-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isDeleting ? '削除中...' : '削除'}
                </button>

              </div>
            )}

          </div>
        </header>

        {/* 記事本文 */}
        <section className="p-6 md:p-10">

          <div className="mb-8 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-pink-100 text-xl text-pink-700"
            >
              ♡
            </span>

            <div>
              <p className="text-xs font-semibold tracking-widest text-pink-700">
                ARTICLE CONTENT
              </p>

              <p className="text-sm text-slate-500">
                記事本文
              </p>
            </div>
          </div>

          {/* Markdown表示 */}
          <div className="prose prose-pink max-w-none break-words
            prose-headings:text-pink-900
            prose-p:text-slate-700
            prose-strong:text-pink-900
            prose-li:text-slate-700
            prose-blockquote:rounded-r-xl
            prose-blockquote:border-pink-300
            prose-blockquote:bg-pink-50
            prose-blockquote:py-2
            prose-blockquote:pr-4
            prose-blockquote:text-pink-800
            prose-pre:overflow-x-auto
            prose-pre:rounded-2xl
            prose-pre:bg-slate-900
            prose-a:text-pink-700"
          >
            <ReactMarkdown>
              {article.content}
            </ReactMarkdown>
          </div>

        </section>

        {/* 記事下部のメッセージ */}
        <footer className="border-t border-pink-100 bg-gradient-to-r from-pink-50 to-amber-50 p-6 text-center md:p-8">

          <p
            aria-hidden="true"
            className="mb-3 text-3xl text-pink-500"
          >
            ♡
          </p>

          <p className="font-semibold text-pink-800">
            学びをつなぐ、未来を彩る。
          </p>

          <p className="mt-2 text-xs tracking-widest text-pink-700">
            Learn. Share. Grow.
          </p>

          <Link
            to="/"
            className="mt-5 inline-block rounded-full border border-pink-200 bg-white px-6 py-3 text-sm font-semibold text-pink-800 transition hover:bg-pink-100"
          >
            ほかの記事を読む →
          </Link>

        </footer>

      </article>

    </div>
  );
}