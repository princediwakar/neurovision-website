export default function ConditionCard({
  condition,
}: {
  condition: { name: string; description: string; slug: string };
}) {
  return (
    <a
      href={`/${condition.slug}`}
      className="block p-5 bg-white border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all group"
    >
      <h3 className="font-semibold text-blue-800 group-hover:text-blue-600 transition-colors mb-2">
        {condition.name}
      </h3>
      <p className="text-gray-600 text-sm leading-relaxed">{condition.description}</p>
    </a>
  );
}
