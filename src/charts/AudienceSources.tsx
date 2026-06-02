export default function AudienceSources() {

  const sources = [
    {
      source: "Facebook Organic",
      percentage: "42%",
    },

    {
      source: "LinkedIn Organic",
      percentage: "31%",
    },

    {
      source: "Ads Campaigns",
      percentage: "18%",
    },

    {
      source: "Direct Search",
      percentage: "9%",
    },
  ];

  return (
    <div className="bg-[#202028] border border-[#2e2e38] rounded-2xl p-6 mt-6">

      <div className="flex items-center justify-between mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Audience Sources
          </h2>

          <p className="text-gray-400 mt-1">
            Traffic and engagement origins
          </p>

        </div>

        <div className="text-green-400 font-bold">
          Live
        </div>

      </div>

      <div className="space-y-4">

        {sources.map((source, index) => (

          <div
            key={index}
            className="bg-[#262630] rounded-xl p-4"
          >

            <div className="flex items-center justify-between mb-3">

              <p className="font-medium">
                {source.source}
              </p>

              <p className="font-bold text-blue-400">
                {source.percentage}
              </p>

            </div>

            <div className="w-full bg-[#1d1d24] rounded-full h-3">

              <div
                className="bg-blue-600 h-3 rounded-full"
                style={{
                  width: source.percentage,
                }}
              />

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}