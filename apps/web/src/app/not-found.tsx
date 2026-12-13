import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container-apple grid min-h-dvh place-content-center text-center">
      <p className="eyebrow">404</p>
      <h1 className="display mt-2 text-5xl">Halaman tidak ditemukan.</h1>
      <Link href="/" className="btn btn-primary mx-auto mt-8">
        Kembali ke beranda
      </Link>
    </main>
  );
}
