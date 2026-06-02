interface Props {
  title: string;
  value: string;
}

export default function KpiCard({
  title,
  value,
}: Props) {
  return (
    <div className="bg-[#232329] p-5 rounded-2xl">
      <p className="text-gray-400">
        {title}
      </p>

      <h3 className="text-3xl font-bold mt-3">
        {value}
      </h3>
    </div>
  );
}
