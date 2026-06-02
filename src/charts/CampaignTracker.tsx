export default function CampaignTracker() {

  const campaigns = [
    {
      campaign: "Industrial Boilers Campaign",
      reach: "12.4K",
      engagement: "3.1K",
      status: "Active",
    },

    {
      campaign: "Waste Management Awareness",
      reach: "8.9K",
      engagement: "2.4K",
      status: "Growing",
    },

    {
      campaign: "Pollution Control Solutions",
      reach: "5.2K",
      engagement: "1.1K",
      status: "Stable",
    },

    {
      campaign: "Installation Projects",
      reach: "15.7K",
      engagement: "4.8K",
      status: "Top Performing",
    },
  ];

  return (
    <div className="bg-[#202028] border border-[#2e2e38] rounded-2xl p-6 mt-6">

      <div className="flex items-center justify-between mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Campaign Performance
          </h2>

          <p className="text-gray-400 mt-1">
            Active marketing campaign analytics
          </p>

        </div>

        <div className="text-green-400 font-bold">
          Real Time
        </div>

      </div>

      <table className="w-full">

        <thead>

          <tr className="border-b border-[#2e2e38] text-gray-400">

            <th className="text-left pb-4">
              Campaign
            </th>

            <th className="text-left pb-4">
              Reach
            </th>

            <th className="text-left pb-4">
              Engagement
            </th>

            <th className="text-left pb-4">
              Status
            </th>

          </tr>

        </thead>

        <tbody>

          {campaigns.map((campaign, index) => (

            <tr
              key={index}
              className="border-b border-[#2e2e38]"
            >

              <td className="py-4">
                {campaign.campaign}
              </td>

              <td className="py-4">
                {campaign.reach}
              </td>

              <td className="py-4">
                {campaign.engagement}
              </td>

              <td className="py-4 font-bold text-blue-400">
                {campaign.status}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}