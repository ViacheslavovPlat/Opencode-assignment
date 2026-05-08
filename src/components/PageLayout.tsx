import Link from "next/link";

type PageLayoutProps = {
  title: string;
  children: React.ReactNode;
};

export default function PageLayout({ title, children }: PageLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex gap-6">
          <Link href="/" className="text-blue-600 hover:text-blue-800 font-medium">
            Home
          </Link>
          <Link href="/page-a" className="text-blue-600 hover:text-blue-800 font-medium">
            Page A
          </Link>
          <Link href="/page-b" className="text-blue-600 hover:text-blue-800 font-medium">
            Page B
          </Link>
          <Link href="/page-c" className="text-blue-600 hover:text-blue-800 font-medium">
            Page C
          </Link>
        </div>
      </nav>
      <main className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">{title}</h1>
        {children}
      </main>
    </div>
  );
}
