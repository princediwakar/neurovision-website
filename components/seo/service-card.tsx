export default function ServiceCard({
  service,
}: {
  service: { name: string; description: string; icon: string };
}) {
  return (
    <div className="p-5 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-all">
      <div className="flex items-center gap-3 mb-3">
        <span className="text-2xl">{getIcon(service.icon)}</span>
        <h3 className="font-semibold text-gray-900">{service.name}</h3>
      </div>
      <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
    </div>
  );
}

function getIcon(icon: string): string {
  const icons: Record<string, string> = {
    Brain: "🧠",
    Eye: "👁️",
    Heart: "❤️",
    Activity: "📊",
    Shield: "🛡️",
    Scan: "🔬",
    Pill: "💊",
    Hand: "🤝",
    Zap: "⚡",
    Camera: "📷",
    Target: "🎯",
    Syringe: "💉",
    Scalpel: "🔪",
    Clock: "⏰",
    Stethoscope: "🩺",
    Clipboard: "📋",
  };
  return icons[icon] || "✦";
}
