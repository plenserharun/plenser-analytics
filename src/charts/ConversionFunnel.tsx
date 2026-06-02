export default function ConversionFunnel() {

  const funnel = [
    {
      stage: "Impressions",
      value: "24.8K",
      width: "100%",
    },

    {
      stage: "Engagements",
      value: "8.4K",
      width: "75%",
    },

    {
      stage: "Leads",
      value: "2.1K",
      width: "50%",
    },

    {
      stage: "Clients",
      value: "320",
      width: "30%",
    },
  ];

  return (
    <div className="bg-[#202028] border border-[#2e2e38] rounded-2xl p-6 mt-6">

      <div className="flex items-center justify-between mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Conversion Funnel
          </h2>

          <p className="text-gray-400 mt-1">
            Audience to client conversion analysis
          </p>

        </div>

        <div className="text-blue-400 font-bold">
          Funnel Analytics
        </div>

      </div>

      <div className="space-y-5">

        {funnel.map((item, index) => (

          <div key={index}>

            <div className="flex items-center justify-between mb-2">

              <p className="font-medium">
                {item.stage}
              </p>

              <p className="font-bold">
                {item.value}
              </p>

            </div>

            <div className="w-full bg-[#262630] rounded-full h-5">

              <div
                className="bg-blue-600 h-5 rounded-full"
                style={{
                  width: item.width,
                }}
              />

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}