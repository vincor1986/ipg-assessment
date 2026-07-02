// AI-assited (entire component)
function LoadingIndicator({ loading }) {
  if (!loading) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="absolute inset-0 z-50 flex items-center justify-center bg-black/70"
    >
      <div className="flex flex-col items-center gap-3">
        <svg className="animate-spin h-8 w-8 text-white" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
        <span className="text-sm font-medium text-white">Loading…</span>
      </div>
    </div>
  );
}

export default LoadingIndicator;