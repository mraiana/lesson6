import Link from "next/link";

export function NavBar() {
    return (
        <nav className="w-full bg-[#f4f4f4] shadow-md py-4 px-6 font-[Poppins]">
            <div className="flex flex-wrap justify-center gap-5">
                <Link className="font-semibold text-gray-700 hover:text-[#9932CC] transition" href="/">Home</Link>
                <Link className="font-semibold text-gray-700 hover:text-[#9932CC] transition" href="/about">About</Link>
                <Link className="font-semibold text-gray-700 hover:text-[#9932CC] transition" href="/category">Category</Link>
                <Link className="font-semibold text-gray-700 hover:text-[#9932CC] transition" href="/favorites">Favorites</Link>
                <Link className="font-semibold text-gray-700 hover:text-[#9932CC] transition" href="/feed">Feed</Link>
                <Link className="font-semibold text-gray-700 hover:text-[#9932CC] transition" href="/profile">Profile</Link>
            </div>
        </nav>
    );
}
