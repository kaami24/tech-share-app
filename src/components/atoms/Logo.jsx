export default function Logo() {
  return (
    <div className="flex items-center gap-3">

      {/* Angel Heart ロゴ */}
      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-400 via-pink-600 to-rose-700 shadow-lg transition duration-300 group-hover:scale-105">

        <svg
          viewBox="0 0 64 48"
          className="h-14 w-14"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >

          {/* 左右の天使の羽 */}
          <g
            fill="white"
            stroke="#fbcfe8"
            strokeWidth="0.8"
            strokeLinejoin="round"
          >
            <path
              d="M23 23 C14 21 7 14 3 7 C2 18 6 25 13 28 C8 27 5 25 3 23 C5 31 11 34 17 34 C13 35 11 34 9 33 C13 40 21 38 26 31Z"
            />

            <path
              d="M23 23 C14 21 7 14 3 7 C2 18 6 25 13 28 C8 27 5 25 3 23 C5 31 11 34 17 34 C13 35 11 34 9 33 C13 40 21 38 26 31Z"
              transform="translate(64 0) scale(-1 1)"
            />
          </g>

          {/* ハート */}
          <path
            d="M32 42 C26 36 19 29 19 21 C19 12 28 11 32 18 C36 11 45 12 45 21 C45 29 38 36 32 42Z"
            fill="#db2777"
            stroke="white"
            strokeWidth="2"
          />

          {/* プログラミング記号 */}
          <path
            d="M29 20 L24 25 L29 30 M35 20 L40 25 L35 30"
            stroke="white"
            strokeWidth="1.8"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* ゴールドの輝き */}
          <path
            d="M32 0 Q32 7 39 7 Q32 7 32 14 Q32 7 25 7 Q32 7 32 0Z"
            fill="#f6d99e"
          />

          <circle
            cx="17"
            cy="7"
            r="1.5"
            fill="#f6d99e"
          />

          <circle
            cx="47"
            cy="7"
            r="1.5"
            fill="#f6d99e"
          />

        </svg>

      </div>

      {/* アプリ名 */}
      <div>
        <span className="block text-3xl font-extrabold leading-none tracking-tight text-rose-700 md:text-4xl">
          TechShare
        </span>

        <span className="mt-2 block text-xs font-medium tracking-widest text-pink-700">
          Learn. Share. Grow.
        </span>
      </div>

    </div>
  );
}
