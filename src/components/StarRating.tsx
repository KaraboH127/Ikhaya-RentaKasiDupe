type Props = {
  rating: number;
  count?: number;
  size?: 'sm' | 'md' | 'lg';
};

export default function StarRating({ rating, count, size = 'md' }: Props) {
  const stars = Array.from({ length: 5 }, (_, i) => i + 1);
  const sizeClass = size === 'sm' ? 'text-xs' : size === 'lg' ? 'text-lg' : 'text-sm';

  return (
    <span className={`inline-flex items-center gap-1 ${sizeClass}`}>
      <span className="flex">
        {stars.map((s) => (
          <span key={s} className={s <= Math.round(rating) ? 'text-amber-400' : 'text-gray-300'}>
            ★
          </span>
        ))}
      </span>
      <span className="font-semibold text-gray-800">{rating.toFixed(1)}</span>
      {count !== undefined && <span className="text-gray-500">({count})</span>}
    </span>
  );
}
