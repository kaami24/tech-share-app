const variants = {
  primary:
    'bg-gradient-to-r from-pink-700 to-rose-600 text-white font-bold shadow-md hover:-translate-y-0.5 hover:shadow-lg',

  secondary:
    'border border-pink-200 bg-pink-50 text-pink-800 font-medium hover:bg-pink-100',

  danger:
    'border border-rose-300 bg-white text-rose-700 font-semibold hover:bg-rose-100',
};

export default function Button({
  children,
  variant = 'primary',
  type = 'button',
  className = '',
  ...props
}) {
  return (
    <button
      type={type}
      className={`
        rounded-full
        px-6
        py-3
        text-sm
        transition
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-pink-500
        disabled:cursor-not-allowed
        disabled:opacity-50
        ${variants[variant] || variants.primary}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}