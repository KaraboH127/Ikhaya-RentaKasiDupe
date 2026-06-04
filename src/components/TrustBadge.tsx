type Props = {
  label: string;
  size?: 'sm' | 'md';
};

const badgeConfig: Record<string, { icon: string; color: string }> = {
  'ID Verified': { icon: '🪪', color: 'bg-green-100 text-green-800 border-green-200' },
  'Lease Contract': { icon: '📄', color: 'bg-blue-100 text-blue-800 border-blue-200' },
  'Water Included': { icon: '💧', color: 'bg-sky-100 text-sky-800 border-sky-200' },
  'Electricity Included': { icon: '⚡', color: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
  'Pre-paid Meter': { icon: '🔌', color: 'bg-orange-100 text-orange-800 border-orange-200' },
  'Own Bathroom': { icon: '🚿', color: 'bg-teal-100 text-teal-800 border-teal-200' },
  'NSFAS Friendly': { icon: '🎓', color: 'bg-purple-100 text-purple-800 border-purple-200' },
  'Registered Owner': { icon: '🏠', color: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
  'Phone Verified': { icon: '📱', color: 'bg-indigo-100 text-indigo-800 border-indigo-200' },
};

export default function TrustBadge({ label, size = 'md' }: Props) {
  const config = badgeConfig[label] || { icon: '✅', color: 'bg-gray-100 text-gray-700 border-gray-200' };
  return (
    <span
      className={`inline-flex items-center gap-1 border rounded-full font-medium ${config.color} ${
        size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-xs px-2.5 py-1'
      }`}
    >
      <span>{config.icon}</span>
      {label}
    </span>
  );
}
