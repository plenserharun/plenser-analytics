export default function GrowthForecast() {

  const forecasts = [
    {
      period: "Next Week",
      audience: "+8%",
      engagement: "+12%",
    },

    {
      period: "Next Month",
      audience: "+18%",
      engagement: "+24%",
    },

    {
      period: "Quarterly",
      audience: "+37%",
      engagement: "+51%",
    },

    {
      period: "Annual",
      audience: "+82%",
      engagement: "+113%",
    },
  ];

  return (
    <div className="bg-[#202028] border border-[#2e2e38] rounded-2xl p-6 mt-6">

      <div className="flex items-center justify-between mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Growth Forecast
          </h2>

          <p className="text-gray-400 mt-1">
            AI projected growth performance
          </p>

        </div>

        <div className="text-cyan-400 font-bold">
          Predictive AI
        </div>

      </div>

      <div className="grid grid-cols-4 gap-5">

        {forecasts.map((forecast, index) => (

          <div
            key={index}
            className="bg-[#262630] rounded-2xl p-5"
          >

            <h3 className="text-lg font-bold mb-5">
              {forecast.period}
            </h3>

            <div className="space-y-3">

              <div>

                <p className="text-gray-400 text-sm">
                  Audience
                </p>

                <p className="text-green-400 font-bold text-xl mt-1">
                  {forecast.audience}
                </p>

              </div>

              <div>

                <p className="text-gray-400 text-sm">
                  Engagement
                </p>

                <p className="text-blue-400 font-bold text-xl mt-1">
                  {forecast.engagement}
                </p>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}