export default function CompetitorTracker() {

  const competitors = [
    {
      company: "Industrial Heat Africa",
      followers: "4.2K",
      engagement: "3.8%",
      trend: "+12%",
    },

    {
      company: "Eco Waste Systems",
      followers: "3.1K",
      engagement: "2.9%",
      trend: "+7%",
    },

    {
      company: "Thermal Engineering Ltd",
      followers: "5.7K",
      engagement: "4.4%",
      trend: "+18%",
    },

    {
      company: "Green Pollution Control",
      followers: "2.4K",
      engagement: "2.1%",
      trend: "+4%",
    },
  ];

  return (
    <div className="bg-[#202028] border border-[#2e2e38] rounded-2xl p-6 mt-6">

      <div className="flex items-center justify-between mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Competitor Intelligence
          </h2>

          <p className="text-gray-400 mt-1">
            Industry competitor benchmarking
          </p>

        </div>

        <div className="text-red-400 font-bold">
          Market Watch
        </div>

      </div>

      <table className="w-full">

        <thead>

          <tr className="border-b border-[#2e2e38] text-gray-400">

            <th className="text-left pb-4">
              Company
            </th>

            <th className="text-left pb-4">
              Followers
            </th>

            <th className="text-left pb-4">
              Engagement
            </th>

            <th className="text-left pb-4">
              Trend
            </th>

          </tr>

        </thead>

        <tbody>

          {competitors.map((company, index) => (

            <tr
              key={index}
              className="border-b border-[#2e2e38]"
            >

              <td className="py-4">
                {company.company}
              </td>

              <td className="py-4">
                {company.followers}
              </td>

              <td className="py-4">
                {company.engagement}
              </td>

              <td className="py-4 text-green-400 font-bold">
                {company.trend}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}