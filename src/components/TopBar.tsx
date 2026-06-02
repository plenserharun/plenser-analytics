export default function TopBar() {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">

      <div>

        <h1 className="text-4xl font-bold tracking-tight">
          Social Media Intelligence Dashboard
        </h1>

        <p className="text-gray-400 mt-2">
          Facebook + LinkedIn Analytics
        </p>

      </div>

      <div className="flex flex-wrap gap-3">

        <button className="bg-[#262630] hover:bg-[#31313d] transition px-5 py-3 rounded-xl">
          Daily
        </button>

        <button className="bg-[#262630] hover:bg-[#31313d] transition px-5 py-3 rounded-xl">
          Weekly
        </button>

        <button className="bg-blue-600 hover:bg-blue-500 transition px-5 py-3 rounded-xl">
          Monthly
        </button>

        <button className="bg-[#262630] hover:bg-[#31313d] transition px-5 py-3 rounded-xl">
          Quarterly
        </button>

        <button className="bg-[#262630] hover:bg-[#31313d] transition px-5 py-3 rounded-xl">
          Annual
        </button>

      </div>

    </div>
  );
}