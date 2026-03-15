function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-32 gap-4">
      <div className="w-10 h-10 rounded-full border-2 border-white/10 border-t-rose-500 animate-spin" />
      <p className="text-white/40 text-sm font-body tracking-wide">Loading photos…</p>
    </div>
  );
}

export default LoadingSpinner;
