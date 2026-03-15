function ErrorMessage({ message }) {
  return (
    <div className="flex flex-col items-center justify-center py-32 gap-3">
      <div className="text-3xl">⚠️</div>
      <p className="text-rose-400 text-base font-medium font-body">{message}</p>
      <p className="text-white/30 text-sm font-body">Check your connection and refresh the page.</p>
    </div>
  );
}

export default ErrorMessage;
