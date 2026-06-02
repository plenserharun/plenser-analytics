export default function SentimentAnalysis() {

  const sentiments = [
    {
      type: "Positive",
      percentage: "72%",
      color: "bg-green-500",
    },

    {
      type: "Neutral",
      percentage: "21%",
      color: "bg-yellow-500",
    },

    {
      type: "Negative",
      percentage: "7%",
      color: "bg-red-500",
    },
  ];

  return (
    <div className="bg-[#202028] border border-[#2e2e38] rounded-2xl p-6 mt-6">

      <div className="flex items-center justify-between mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Audience Sentiment
          </h2>

          <p className="text-gray-400 mt-1">
            Public interaction and reaction analysis
          </p>

        </div>

        <div className="text-green-400 font-bold">
          AI Analysis
        </div>

      </div>

      <div className="space-y-5">

        {sentiments.map((item, index) => (

          <div key={index}>

            <div className="flex items-center justify-between mb-2">

              <p className="font-medium">
                {item.type}
              </p>

              <p className="font-bold">
                {item.percentage}
              </p>

            </div>

            <div className="w-full bg-[#262630] rounded-full h-4">

              <div
                className={`${item.color} h-4 rounded-full`}
                style={{
                  width: item.percentage,
                }}
              />

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}