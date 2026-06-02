export default function AdPerformance() {

  const ads = [
    {
      campaign: "Industrial Boilers",
      spend: "$420",
      roi: "4.2x",
      clicks: "2.1K",
    },

    {
      campaign: "Waste Management",
      spend: "$310",
      roi: "3.7x",
      clicks: "1.8K",
    },

    {
      campaign: "Installation Projects",
      spend: "$520",
      roi: "5.4x",
      clicks: "3.4K",
    },

    {
      campaign: "Pollution Control",
      spend: "$190",
      roi: "2.8x",
      clicks: "980",
    },
  ];

  return (
    <div className="bg-[#202028] border border-[#2e2e38] rounded-2xl p-6 mt-6">

      <div className="flex items-center justify-between mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Ad Performance
          </h2>

          <p className="text-gray-400 mt-1">
            Advertising ROI and engagement tracking
          </p>

        </div>

        <div className="text-green-400 font-bold">
          ROI Optimized
        </div>

      </div>

      <table className="w-full">

        <thead>

          <tr className="border-b border-[#2e2e38] text-gray-400">

            <th className="text-left pb-4">
              Campaign
            </th>

            <th className="text-left pb-4">
              Spend
            </th>

            <th className="text-left pb-4">
              ROI
            </th>

            <th className="text-left pb-4">
              Clicks
            </th>

          </tr>

        </thead>

        <tbody>

          {ads.map((ad, index) => (

            <tr
              key={index}
              className="border-b border-[#2e2e38]"
            >

              <td className="py-4">
                {ad.campaign}
              </td>

              <td className="py-4">
                {ad.spend}
              </td>

              <td className="py-4 text-green-400 font-bold">
                {ad.roi}
              </td>

              <td className="py-4">
                {ad.clicks}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}