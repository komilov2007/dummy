import Link from 'next/link';

export default function Header() {
  return (
    <header className="border-b">
      <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold">
          Shop
        </Link>

        <div className="flex items-center gap-4 text-sm">
          <Link href="/">Home</Link>
          <Link href="/admin">Admin</Link>
          <Link href="/login">Login</Link>
        </div>
      </div>
    </header>
  );
}
