import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSearch } from '../hooks/useSearch';

const API_URL = import.meta.env.VITE_API_URL;

export default function Home() {
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // カスタムフックによる検索機能
  const {
    searchQuery,
    setSearchQuery,
    filteredArticles,
  } = useSearch(articles);

  // APIから記事を取得
  useEffect(() => {
    fetch(`${API_URL}/articles`)
      .then((res) => {
        if (!res.ok) {
          throw new Error('記事の取得に失敗しました');
        }

        return res.json();
      })
      .then((data) => setArticles(data))
      .catch((err) => setError(err.message))
      .finally(() => setIsLoading(false));
  }, []);

  // 読み込み中
  if (isLoading) {
    return (
      <div className="py-16 text-center text-pink-700">
        <p className="mb-3 animate-pulse text-3xl">♡</p>
        <p>記事を読み込み中...</p>
      </div>
    );
  }

  // エラー表示
  if (error) {
    return (
      <div
        role="alert"
        className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-rose-800"
      >
        {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen rounded-3xl bg-pink-50 p-4 md:p-6">

      {/* メインビジュアル */}
      <section className="relative mb-8 overflow-hidden rounded-3xl border border-pink-200 bg-gradient-to-br from-pink-100 via-rose-100 to-amber-50 p-6 shadow-sm md:p-10">

        {/* 天使の羽とゴールドの輝き */}
<div
  aria-hidden="true"
  className="pointer-events-none absolute -right-4 top-1/2 w-48 -translate-y-1/2 select-none md:right-2 md:w-72"
>
  <svg
    viewBox="0 0 160 120"
    className="h-auto w-full"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* 左右の天使の羽 */}
    <g
      transform="translate(0 4) scale(2.5)"
      fill="#ec4899"
      opacity="0.14"
    >
      <path
        d="M23 23 C14 21 7 14 3 7 C2 18 6 25 13 28 C8 27 5 25 3 23 C5 31 11 34 17 34 C13 35 11 34 9 33 C13 40 21 38 26 31Z"
      />

      <path
        d="M23 23 C14 21 7 14 3 7 C2 18 6 25 13 28 C8 27 5 25 3 23 C5 31 11 34 17 34 C13 35 11 34 9 33 C13 40 21 38 26 31Z"
        transform="translate(64 0) scale(-1 1)"
      />
    </g>

    {/* 中央のハート */}
    <path
      d="M80 105 C65 90 47 75 47 55 C47 32 70 30 80 48 C90 30 113 32 113 55 C113 75 95 90 80 105Z"
      fill="#f9a8d4"
      fillOpacity="0.10"
      stroke="#db2777"
      strokeWidth="2.5"
      strokeOpacity="0.18"
    />

    {/* ゴールドのキラキラ */}
    <g fill="#c9a46c" opacity="0.65">
      <path d="M80 0 Q80 10 90 10 Q80 10 80 20 Q80 10 70 10 Q80 10 80 0Z" />
      <path d="M135 8 Q135 15 142 15 Q135 15 135 22 Q135 15 128 15 Q135 15 135 8Z" />
      <path d="M25 5 Q25 11 31 11 Q25 11 25 17 Q25 11 19 11 Q25 11 25 5Z" />
      <path d="M145 85 Q145 92 152 92 Q145 92 145 99 Q145 92 138 92 Q145 92 145 85Z" />

      <circle cx="15" cy="65" r="2" />
      <circle cx="120" cy="105" r="2" />
      <circle cx="45" cy="110" r="1.5" />
      <circle cx="150" cy="40" r="1.5" />
    </g>
  </svg>
</div>

        <div className="relative">

          <p className="mb-3 text-xs font-semibold tracking-widest text-pink-800">
            ✦ YOUR KNOWLEDGE LIBRARY
          </p>

          <h1 className="mb-3 text-3xl font-bold leading-relaxed text-pink-900 md:text-4xl">
            学びをつなぐ、未来を彩る。
          </h1>

          <p className="text-sm leading-relaxed text-pink-800 md:text-base">
            今日の学びを、誰かの明日のヒントに。
          </p>

          <span className="mt-5 inline-block rounded-full border border-pink-200 bg-white/80 px-4 py-2 text-xs font-medium text-pink-800">
            ♡ Learn. Share. Grow.
          </span>

        </div>

      </section>

      {/* 検索エリア */}
      <section className="mb-8 rounded-3xl border border-pink-100 bg-white p-5 shadow-sm">

        <label
          htmlFor="article-search"
          className="mb-3 block text-sm font-semibold tracking-wide text-pink-800"
        >
          ✦ SEARCH ｜ 記事を探す
        </label>

        <div className="flex flex-wrap items-center gap-3">

          <input
            id="article-search"
            type="search"
            value={searchQuery}
            onChange={(event) =>
              setSearchQuery(event.target.value)
            }
            placeholder="気になる技術・キーワードを検索"
            className="min-w-0 flex-1 rounded-full border border-pink-200 bg-pink-50 px-5 py-3 text-sm text-slate-800 outline-none transition focus:border-pink-500 focus:ring-2 focus:ring-pink-200"
          />

          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="rounded-full border border-pink-200 bg-pink-100 px-5 py-3 text-sm font-medium text-pink-800 transition hover:bg-pink-200"
            >
              × クリア
            </button>
          )}

        </div>

        <p className="mt-3 text-xs text-slate-500">
          記事タイトル・本文から検索できます。
        </p>

      </section>

      {/* 記事一覧の見出し */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

        <div>
          <p className="mb-1 text-xs font-semibold tracking-widest text-pink-700">
            KNOWLEDGE COLLECTION
          </p>

          <h2 className="text-2xl font-bold text-pink-900">
            Latest Articles
          </h2>

          <p className="mt-1 text-sm text-pink-800">
            記事一覧
          </p>
        </div>

        <span
          aria-live="polite"
          className="rounded-full border border-pink-200 bg-white px-4 py-2 text-sm font-semibold text-pink-800"
        >
          {filteredArticles.length} / {articles.length} 件
        </span>

      </div>

      {/* 検索結果 */}
      {filteredArticles.length === 0 ? (

        <div className="rounded-3xl border border-pink-100 bg-white px-6 py-16 text-center shadow-sm">

          <p
            aria-hidden="true"
            className="mb-4 text-5xl text-pink-300"
          >
            ♡
          </p>

          <h3 className="mb-2 text-xl font-bold text-pink-900">
            記事が見つかりません
          </h3>

          <p className="text-sm text-slate-500">
            別のキーワードで検索してみてください。
          </p>

          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-6 rounded-full bg-pink-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-pink-800"
            >
              すべての記事を表示
            </button>
          )}

        </div>

      ) : (

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

          {filteredArticles.map((article) => (

            <Link
              key={article.id}
              to={`/articles/${article.id}`}
              className="group flex h-full min-w-0 flex-col rounded-3xl border border-pink-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-pink-300 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
            >

              {/* カード上部 */}
              <div className="mb-4 flex items-center justify-between">

                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-pink-100 text-2xl text-pink-700">
                  ♡
                </span>

                <span className="text-xs font-semibold tracking-widest text-amber-700">
                  ✦ KNOWLEDGE
                </span>

              </div>

              {/* 記事タイトル */}
              <h3 className="mb-3 break-words text-xl font-bold leading-relaxed text-pink-900 transition group-hover:text-pink-700">
                {article.title}
              </h3>

              {/* 本文のプレビュー */}
              <p className="mb-5 line-clamp-3 break-words text-sm leading-relaxed text-slate-600">
                {article.content
                  .replace(/[#*`>]/g, '')
                  .replace(/\s+/g, ' ')
                  .trim()}
              </p>

              {/* 投稿者・作成日 */}
              <div className="mt-auto border-t border-pink-100 pt-4">

                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">

                  <span>♡ {article.author}</span>
                  <span>・</span>
                  <span>{article.createdAt}</span>

                </div>

                <div className="mt-4 flex justify-end">

                  <span className="rounded-full bg-pink-100 px-4 py-2 text-xs font-semibold text-pink-800 transition group-hover:bg-pink-700 group-hover:text-white">
                    続きを読む →
                  </span>

                </div>

              </div>

            </Link>

          ))}

        </div>

      )}

      {/* ページ下部 */}
      <footer className="mt-12 py-6 text-center">

        <p className="text-sm font-medium text-pink-800">
          ♡ TechShare
        </p>

        <p className="mt-2 text-xs tracking-widest text-pink-700">
          Learn. Share. Grow.
        </p>

      </footer>

    </div>
  );
}
