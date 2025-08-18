import Link from "next/link";

export default function HomeLayout({ children }) {
  return (
    <>
      <header className="bg-neutral-900 items-center p-4 grid grid-cols-5 gap-4">
        <h1 className="text-3xl font-serif underline col-span-2 col-start-2">YomuKura</h1>
        <nav className="flex space-x-4 justify-end col-span-1 col-start-4">
          <Link href="/home" className="text-blue-500 hover:underline">
            Home
          </Link>
          <Link href="/home/profile" className="text-blue-500 hover:underline">
            Profile
          </Link>
        </nav>
      </header>
      <main>{children}</main>
    </>
  );
}