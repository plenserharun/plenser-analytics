interface Props {
  title: string;
  value: string;
  change: string;
}

export default function MetricCard({
  title,
  value,
  change,
}: Props) {
  return (
    <div className="bg-[#202028] border border-[#2e2e38] rounded-2xl p-6">

      <div className="flex items-center justify-between">

        <p className="text-gray-400">
          {title}
        </p>

        <span className="text-green-400 text-sm font-bold">
          {change}
        </span>

      </div>

      <h2 className="text-4xl font-bold mt-4">
        {value}
      </h2>

    </div>
  );
}