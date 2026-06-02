export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-[#2b2b31] text-white p-6">

      <h1 className="text-3xl font-bold mb-6">
        Product Line Intelligence
      </h1>

      <div className="grid grid-cols-4 gap-5">

        <div className="bg-[#232329] p-5 rounded-2xl">
          Installation Projects
        </div>

        <div className="bg-[#232329] p-5 rounded-2xl">
          Waste Management
        </div>

        <div className="bg-[#232329] p-5 rounded-2xl">
          Boiler Systems
        </div>

        <div className="bg-[#232329] p-5 rounded-2xl">
          Pollution Control
        </div>

      </div>

    </main>
  );
}