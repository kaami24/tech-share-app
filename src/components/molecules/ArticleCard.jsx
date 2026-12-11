import { Link } from 'react-router-dom';

export default function ArticleCard({ article }) {
  return (
    <Link
      to={`/articles/${article.id}`}
      className="group flex h-full min-w-0 flex-col rounded-3xl border border-pink-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-pink-300 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
    >

      {/* カード上部の装飾 */}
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

        {/* 詳細ページへの誘導 */}
        <div className="mt-4 flex justify-end">

          <span className="rounded-full bg-pink-100 px-4 py-2 text-xs font-semibold text-pink-800 transition group-hover:bg-pink-700 group-hover:text-white">
            続きを読む →
          </span>

        </div>

      </div>

    </Link>
  );
}