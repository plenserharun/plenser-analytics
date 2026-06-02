import Link
from "next/link";

export default function
Sidebar() {

  return (

    <aside className="w-72 bg-[#15151b] border-r border-[#2c2c35] min-h-screen p-6">

      <div className="mb-12">

        <h1 className="text-4xl font-bold text-blue-500">
          PLENSER
        </h1>

        <p className="text-gray-400 mt-2">
          Intelligence Suite
        </p>

      </div>

      <nav className="space-y-4">

        <Link
          href="/facebook"
        >

          <div className="bg-blue-600 text-white font-bold rounded-xl px-5 py-4 cursor-pointer">

            Facebook Analytics

          </div>

        </Link>

        <Link
          href="/linkedin"
        >

          <div className="bg-[#232329] hover:bg-[#2b2b33] text-white rounded-xl px-5 py-4 transition-all cursor-pointer">

            LinkedIn Analytics

          </div>

        </Link>

        <div className="bg-[#232329] hover:bg-[#2b2b33] text-white rounded-xl px-5 py-4 transition-all cursor-pointer">

          Instagram Analytics

        </div>

        <div className="bg-[#232329] hover:bg-[#2b2b33] text-white rounded-xl px-5 py-4 transition-all cursor-pointer">

          Website Intelligence

        </div>

        <div className="bg-[#232329] hover:bg-[#2b2b33] text-white rounded-xl px-5 py-4 transition-all cursor-pointer">

          Executive Reports

        </div>

      </nav>

    </aside>

  );

}