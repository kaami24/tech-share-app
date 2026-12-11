import Button from '../atoms/Button';

export default function SearchBar({
  searchQuery,
  setSearchQuery,
}) {
  return (
    <section className="mb-8 rounded-3xl border border-pink-100 bg-white p-5 shadow-sm">

      {/* 検索欄の見出し */}
      <label
        htmlFor="article-search"
        className="mb-3 block text-sm font-semibold tracking-wide text-pink-800"
      >
        ✦ SEARCH ｜ 記事を探す
      </label>

      <div className="flex flex-wrap items-center gap-3">

        {/* キーワード入力欄 */}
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

        {/* 検索解除ボタン */}
        {searchQuery && (
          <Button
            variant="secondary"
            onClick={() => setSearchQuery('')}
          >
            × クリア
          </Button>
        )}

      </div>

      {/* 検索の説明 */}
      <p className="mt-3 text-xs text-slate-500">
        記事タイトル・本文から検索できます。
      </p>

    </section>
  );
}