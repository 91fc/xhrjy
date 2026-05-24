"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="page" id="main" style={{ textAlign: "center" }}>
      <h1>出了点问题</h1>
      <p>{error.message || "页面加载时发生错误。"}</p>
      <button className="button" onClick={reset}>
        重试
      </button>
    </main>
  );
}
