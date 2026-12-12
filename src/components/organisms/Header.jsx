import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Logo from '../atoms/Logo';
import Button from '../atoms/Button';

export default function Header() {
  const { user, login, logout } = useAuth();

  return (
    <header className="bg-white/95 shadow-sm">

      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-5 md:px-6">

        {/* オリジナルロゴ */}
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

              {/* ログインユーザー */}
              <span className="rounded-full border border-pink-200 bg-pink-50 px-4 py-2 text-xs font-medium text-pink-800">
                ♡ ようこそ、{user.name}さん
              </span>

              {/* 記事作成 */}
              <Link
                to="/create"
                className="rounded-full bg-gradient-to-r from-pink-700 to-rose-600 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
              >
                ✎ 記事を書く
              </Link>

              {/* ログアウト */}
              <Button
                variant="secondary"
                onClick={logout}
              >
                ログアウト
              </Button>

            </>
          ) : (

            /* ログイン */
            <Button
              variant="primary"
              onClick={login}
            >
              ♡ ログイン
            </Button>

          )}

        </nav>

      </div>

      {/* ピンクとゴールドの装飾ライン */}
      <div className="h-1 bg-gradient-to-r from-pink-300 via-pink-600 to-amber-200" />

    </header>
  );
}