export default function RegionalAnalytics() {

  const regions = [
    {
      region: "Nairobi",
      engagement: "42%",
      leads: 28,
    },

    {
      region: "Mombasa",
      engagement: "21%",
      leads: 14,
    },

    {
      region: "Kisumu",
      engagement: "16%",
      leads: 9,
    },

    {
      region: "Nakuru",
      engagement: "11%",
      leads: 6,
    },

    {
      region: "Eldoret",
      engagement: "10%",
      leads: 5,
    },
  ];

  return (
    <div className="bg-[#202028] border border-[#2e2e38] rounded-2xl p-6 mt-6">

      <div className="flex items-center justify-between mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Regional Analytics
          </h2>

          <p className="text-gray-400 mt-1">
            Geographic audience and inquiry distribution
          </p>

        </div>

        <div className="text-orange-400 font-bold">
          Geo Intelligence
        </div>

      </div>

      <div className="space-y-5">

        {regions.map((region, index) => (

          <div key={index}>

            <div className="flex items-center justify-between mb-2">

              <div>

                <p className="font-medium">
                  {region.region}
                </p>

                <p className="text-gray-400 text-sm">
                  {region.leads} Leads
                </p>

              </div>

              <p className="font-bold text-blue-400">
                {region.engagement}
              </p>

            </div>

            <div className="w-full bg-[#262630] rounded-full h-4">

              <div
                className="bg-blue-600 h-4 rounded-full"
                style={{
                  width: region.engagement,
                }}
              />

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}