import { Outlet, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Logo from '../atoms/Logo';

export default function Layout() {
  const { user, login, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-amber-50 text-slate-800">

      {/* 共通ヘッダー */}
      <header className="bg-white/95 shadow-sm">

        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-5 md:px-6">

          {/* 天使の羽付きオリジナルロゴ */}
          <Link
            to="/"
            className="group shrink-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
          >
            <Logo />
          </Link>

          {/* メインメニュー */}
          <nav
            aria-label="メインメニュー"
            className="flex flex-wrap items-center gap-3"
          >

            {user ? (
              <>

                <span className="rounded-full border border-pink-200 bg-pink-50 px-4 py-2 text-xs font-medium text-pink-800">
                  ♡ {user.name} さん
                </span>

                <Link
                  to="/create"
                  className="rounded-full bg-gradient-to-r from-pink-700 to-rose-600 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
                >
                  ✎ 記事を書く
                </Link>

                <button
                  type="button"
                  onClick={logout}
                  className="rounded-full border border-pink-200 bg-pink-50 px-5 py-3 text-sm font-medium text-pink-800 transition hover:bg-pink-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
                >
                  ログアウト
                </button>

              </>
            ) : (

              <button
                type="button"
                onClick={login}
                className="rounded-full bg-gradient-to-r from-pink-700 to-rose-600 px-7 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
              >
                ♡ ログイン
              </button>

            )}

          </nav>

        </div>

        {/* ピンクとゴールドの装飾ライン */}
        <div className="h-1 bg-gradient-to-r from-pink-300 via-pink-600 to-amber-200" />

      </header>

      {/* 各ページの表示エリア */}
      <main className="mx-auto max-w-5xl px-4 py-6 md:px-6 md:py-8">
        <Outlet />
      </main>

    </div>
  );
}