export function Input({ className = "", ...props }) {
  return (
    <input
      {...props}
      className={`rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
    />
  );
}
