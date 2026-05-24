import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page" id="main" style={{ textAlign: "center" }}>
      <h1>404</h1>
      <p>页面不存在。</p>
      <Link className="button" href="/">
        返回首页
      </Link>
    </main>
  );
}
