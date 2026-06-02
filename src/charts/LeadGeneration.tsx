export default function LeadGeneration() {

  const leads = [
    {
      source: "LinkedIn Campaign",
      leads: 48,
      conversion: "18%",
    },

    {
      source: "Facebook Ads",
      leads: 36,
      conversion: "12%",
    },

    {
      source: "Organic Search",
      leads: 22,
      conversion: "9%",
    },

    {
      source: "Direct Inquiries",
      leads: 17,
      conversion: "21%",
    },
  ];

  return (
    <div className="bg-[#202028] border border-[#2e2e38] rounded-2xl p-6 mt-6">

      <div className="flex items-center justify-between mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Lead Generation
          </h2>

          <p className="text-gray-400 mt-1">
            Conversion and acquisition intelligence
          </p>

        </div>

        <div className="text-cyan-400 font-bold">
          Sales Funnel
        </div>

      </div>

      <table className="w-full">

        <thead>

          <tr className="border-b border-[#2e2e38] text-gray-400">

            <th className="text-left pb-4">
              Source
            </th>

            <th className="text-left pb-4">
              Leads
            </th>

            <th className="text-left pb-4">
              Conversion
            </th>

          </tr>

        </thead>

        <tbody>

          {leads.map((lead, index) => (

            <tr
              key={index}
              className="border-b border-[#2e2e38]"
            >

              <td className="py-4">
                {lead.source}
              </td>

              <td className="py-4">
                {lead.leads}
              </td>

              <td className="py-4 text-green-400 font-bold">
                {lead.conversion}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}