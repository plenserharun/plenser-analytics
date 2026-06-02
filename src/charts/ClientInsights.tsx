export default function ClientInsights() {

  const clients = [
    {
      sector: "Manufacturing",
      interest: "High",
      inquiries: 42,
    },

    {
      sector: "Hospitals",
      interest: "Very High",
      inquiries: 31,
    },

    {
      sector: "Food Processing",
      interest: "Medium",
      inquiries: 18,
    },

    {
      sector: "Municipal Projects",
      interest: "Growing",
      inquiries: 14,
    },
  ];

  return (
    <div className="bg-[#202028] border border-[#2e2e38] rounded-2xl p-6 mt-6">

      <div className="flex items-center justify-between mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Client Insights
          </h2>

          <p className="text-gray-400 mt-1">
            Industry demand and inquiry intelligence
          </p>

        </div>

        <div className="text-cyan-400 font-bold">
          Business Intelligence
        </div>

      </div>

      <table className="w-full">

        <thead>

          <tr className="border-b border-[#2e2e38] text-gray-400">

            <th className="text-left pb-4">
              Industry Sector
            </th>

            <th className="text-left pb-4">
              Interest
            </th>

            <th className="text-left pb-4">
              Inquiries
            </th>

          </tr>

        </thead>

        <tbody>

          {clients.map((client, index) => (

            <tr
              key={index}
              className="border-b border-[#2e2e38]"
            >

              <td className="py-4">
                {client.sector}
              </td>

              <td className="py-4 text-blue-400 font-bold">
                {client.interest}
              </td>

              <td className="py-4">
                {client.inquiries}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}