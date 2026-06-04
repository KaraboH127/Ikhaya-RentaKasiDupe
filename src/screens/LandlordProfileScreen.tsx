import { listings, type Listing } from '../data/listings';
import TrustBadge from '../components/TrustBadge';
import StarRating from '../components/StarRating';
import Avatar from '../components/Avatar';

type Props = {
  listing: Listing;
  onBack: () => void;
  onContact: (listing: Listing) => void;
  onSelectListing: (listing: Listing) => void;
};

export default function LandlordProfileScreen({ listing, onBack, onContact, onSelectListing }: Props) {
  const landlord = listing.landlord;

  // Simulate other listings by the same landlord type
  const otherListings = listings.filter((l) => l.id !== listing.id).slice(0, 2);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="flex items-center gap-3 px-4 pt-8 pb-4">
          <button onClick={onBack} className="text-gray-600 text-2xl font-light">‹</button>
          <h1 className="font-bold text-gray-900 text-base">Landlord Profile</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        {/* Identity card */}
        <div className="bg-white mx-4 mt-4 rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          {/* Banner */}
          <div className="bg-gradient-to-r from-green-700 to-emerald-500 h-16 relative">
            <div className="absolute -bottom-8 left-4">
              <Avatar initials={landlord.avatar} verified={landlord.idVerified} size="xl" />
            </div>
          </div>

          <div className="pt-10 px-4 pb-4">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-900">{landlord.name}</h2>
                <p className="text-sm text-gray-500">IkhayaLet member since {landlord.since}</p>
              </div>
              <StarRating rating={landlord.rating} count={landlord.reviews} size="md" />
            </div>

            {/* Verification status */}
            <div className="mt-4 bg-green-50 border border-green-200 rounded-xl p-3">
              <p className="text-xs font-bold text-green-800 mb-2 flex items-center gap-1">
                🛡️ Verification Status
              </p>
              <div className="space-y-2">
                <VerificationRow
                  label="South African ID"
                  status={landlord.idVerified ? 'verified' : 'pending'}
                  detail={landlord.idVerified ? 'Checked by IkhayaLet staff' : 'Waiting for verification'}
                />
                <VerificationRow
                  label="Phone Number"
                  status="verified"
                  detail="OTP confirmed"
                />
                <VerificationRow
                  label="Property Ownership"
                  status="verified"
                  detail="Lease or title deed on record"
                />
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-2 mt-4">
              <StatBox label="Rating" value={`${landlord.rating}★`} color="text-amber-500" />
              <StatBox label="Reviews" value={`${landlord.reviews}`} color="text-blue-600" />
              <StatBox label="Listings" value={`${landlord.totalListings}`} color="text-green-600" />
            </div>

            {/* Response time */}
            <div className="mt-3 flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-xl px-3 py-2">
              <span className="text-sm">⏱️</span>
              <div>
                <p className="text-xs font-semibold text-blue-800">Response time</p>
                <p className="text-xs text-blue-600">{landlord.responseTime}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Trust badges */}
        <div className="mx-4 mt-4 bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <h3 className="text-sm font-bold text-gray-800 mb-3">Trust Badges</h3>
          <div className="flex flex-wrap gap-2">
            {listing.trustBadges.map((b) => <TrustBadge key={b} label={b} />)}
            <TrustBadge label="Phone Verified" />
          </div>
        </div>

        {/* Reviews */}
        <div className="mx-4 mt-4 bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-gray-800">Tenant Reviews</h3>
            <StarRating rating={landlord.rating} count={landlord.reviews} size="sm" />
          </div>

          {/* Rating breakdown */}
          <div className="space-y-1.5 mb-4">
            {[5, 4, 3, 2, 1].map((star) => {
              const pct = star === 5 ? 65 : star === 4 ? 25 : star === 3 ? 7 : star === 2 ? 2 : 1;
              return (
                <div key={star} className="flex items-center gap-2">
                  <span className="text-xs text-gray-500 w-4">{star}★</span>
                  <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                    <div className="bg-amber-400 h-1.5 rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="text-xs text-gray-400 w-6">{pct}%</span>
                </div>
              );
            })}
          </div>

          <div className="space-y-3">
            {listing.reviews.map((review, i) => (
              <div key={i} className="border-t border-gray-100 pt-3">
                <div className="flex items-center gap-2 mb-1.5">
                  <Avatar initials={review.avatar} size="sm" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-xs font-semibold text-gray-800">{review.name}</p>
                      {review.verified && (
                        <span className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full">✓ Verified</span>
                      )}
                    </div>
                    <p className="text-xs text-gray-400">{review.date}</p>
                  </div>
                  <StarRating rating={review.rating} size="sm" />
                </div>
                <p className="text-xs text-gray-600 leading-relaxed pl-8">"{review.text}"</p>
              </div>
            ))}
          </div>
        </div>

        {/* Other listings */}
        <div className="mx-4 mt-4 bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <h3 className="text-sm font-bold text-gray-800 mb-3">Other places on IkhayaLet</h3>
          <div className="space-y-3">
            {otherListings.map((l) => (
              <button
                key={l.id}
                onClick={() => onSelectListing(l)}
                className="w-full flex gap-3 items-center text-left bg-gray-50 rounded-xl p-3 active:scale-[0.98] transition-transform"
              >
                <img src={l.image} alt={l.title} className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-gray-800 truncate">{l.title}</p>
                  <p className="text-xs text-gray-500">📍 {l.township}</p>
                  <p className="text-sm font-bold text-green-700 mt-0.5">R{l.price.toLocaleString()}/mo</p>
                </div>
                <span className="text-gray-400">›</span>
              </button>
            ))}
          </div>
        </div>

        {/* Report */}
        <div className="mx-4 mt-4 mb-4">
          <button className="w-full border border-red-200 text-red-600 text-xs font-medium py-3 rounded-xl">
            🚨 Report this landlord
          </button>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3">
        <button
          onClick={() => onContact(listing)}
          className="w-full bg-green-600 text-white font-bold py-4 rounded-2xl text-sm active:scale-95 transition-transform"
        >
          📞 Contact {landlord.name.split(' ')[0]}
        </button>
      </div>
    </div>
  );
}

function VerificationRow({ label, status, detail }: { label: string; status: 'verified' | 'pending' | 'failed'; detail: string }) {
  const icon = status === 'verified' ? '✅' : status === 'pending' ? '🟡' : '❌';
  const color = status === 'verified' ? 'text-green-700' : status === 'pending' ? 'text-amber-600' : 'text-red-600';
  return (
    <div className="flex items-start gap-2">
      <span className="text-sm flex-shrink-0">{icon}</span>
      <div>
        <p className={`text-xs font-semibold ${color}`}>{label}</p>
        <p className="text-xs text-gray-500">{detail}</p>
      </div>
    </div>
  );
}

function StatBox({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="bg-gray-50 rounded-xl p-3 text-center border border-gray-100">
      <p className={`text-lg font-extrabold ${color}`}>{value}</p>
      <p className="text-xs text-gray-500 mt-0.5">{label}</p>
    </div>
  );
}
