export function Button({ children, className = "", ...props }) {
  return (
    <button
      {...props}
      className={`px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition ${className}`}
    >
      {children}
    </button>
  );
}
