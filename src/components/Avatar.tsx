type Props = {
  initials: string;
  verified?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
};

const colorMap: Record<string, string> = {
  Z: 'bg-emerald-500',
  T: 'bg-blue-500',
  G: 'bg-violet-500',
  M: 'bg-amber-500',
  S: 'bg-rose-500',
  L: 'bg-teal-500',
  A: 'bg-orange-500',
  N: 'bg-cyan-500',
  P: 'bg-pink-500',
  K: 'bg-indigo-500',
  B: 'bg-lime-600',
  V: 'bg-red-500',
};

export default function Avatar({ initials, verified, size = 'md' }: Props) {
  const firstChar = initials?.[0]?.toUpperCase() || 'U';
  const color = colorMap[firstChar] || 'bg-gray-500';

  const sizeClass =
    size === 'sm' ? 'h-8 w-8 text-xs' :
    size === 'md' ? 'h-10 w-10 text-sm' :
    size === 'lg' ? 'h-14 w-14 text-base' :
    'h-20 w-20 text-xl';

  return (
    <div className="relative inline-flex">
      <div className={`${color} ${sizeClass} rounded-full flex items-center justify-center font-bold text-white flex-shrink-0`}>
        {initials}
      </div>
      {verified && (
        <span className="absolute -bottom-0.5 -right-0.5 bg-green-500 rounded-full text-white flex items-center justify-center"
          style={{ width: size === 'sm' ? 14 : size === 'md' ? 16 : 20, height: size === 'sm' ? 14 : size === 'md' ? 16 : 20, fontSize: size === 'sm' ? 8 : 10 }}>
          ✓
        </span>
      )}
    </div>
  );
}
