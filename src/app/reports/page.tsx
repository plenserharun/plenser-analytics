export default function ReportsPage() {
  return (
    <main className="min-h-screen bg-[#2b2b31] text-white p-6">

      <h1 className="text-3xl font-bold mb-6">
        Reports
      </h1>

      <div className="grid grid-cols-3 gap-5">

        <div className="bg-[#232329] p-5 rounded-2xl">
          Weekly Report
        </div>

        <div className="bg-[#232329] p-5 rounded-2xl">
          Monthly Report
        </div>

        <div className="bg-[#232329] p-5 rounded-2xl">
          Quarterly Report
        </div>

      </div>

    </main>
  );
}