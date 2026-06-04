import { useState } from 'react';
import { type Listing } from '../data/listings';
import TrustBadge from '../components/TrustBadge';
import StarRating from '../components/StarRating';
import Avatar from '../components/Avatar';

type Props = {
  listing: Listing;
  onBack: () => void;
  onContact: (listing: Listing) => void;
  onViewLandlord: (listing: Listing) => void;
};

export default function ListingDetailScreen({ listing, onBack, onContact, onViewLandlord }: Props) {
  const [currentImage, setCurrentImage] = useState(0);
  const [showAllAmenities, setShowAllAmenities] = useState(false);
  const [showSafetyTips, setShowSafetyTips] = useState(false);

  const visibleAmenities = showAllAmenities ? listing.amenities : listing.amenities.slice(0, 4);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Image gallery */}
      <div className="relative">
        <img
          src={listing.images[currentImage]}
          alt={listing.title}
          className="w-full h-56 object-cover"
        />
        <button
          onClick={onBack}
          className="absolute top-4 left-4 bg-black/50 text-white rounded-full w-9 h-9 flex items-center justify-center text-lg"
        >
          ‹
        </button>

        {/* Image dots */}
        {listing.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {listing.images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentImage(i)}
                className={`rounded-full transition-all ${
                  i === currentImage ? 'w-4 h-2 bg-white' : 'w-2 h-2 bg-white/60'
                }`}
              />
            ))}
          </div>
        )}

        {/* Verified overlay badge */}
        {listing.landlord.idVerified && (
          <div className="absolute top-4 right-4 bg-green-600 text-white text-xs font-bold px-2.5 py-1.5 rounded-xl flex items-center gap-1">
            <span>🪪</span> Verified Landlord
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto pb-28">
        {/* Title & Price */}
        <div className="px-4 pt-4 pb-3 border-b border-gray-100">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <p className="text-xs font-medium text-green-700 uppercase tracking-wide mb-1">{listing.type}</p>
              <h1 className="text-lg font-bold text-gray-900 leading-snug">{listing.title}</h1>
              <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">📍 {listing.location} · {listing.area}</p>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-2xl font-extrabold text-green-700">R{listing.price.toLocaleString()}</p>
              <p className="text-xs text-gray-500">per month</p>
            </div>
          </div>

          {/* Availability */}
          <div className={`mt-3 inline-flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-full ${
            listing.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            <span>{listing.available ? '✅' : '❌'}</span>
            <span>{listing.available ? `Available ${listing.availableFrom}` : 'Not Available'}</span>
          </div>
        </div>

        {/* Trust shield — the most important section */}
        <div className="mx-4 my-4 bg-green-50 border border-green-200 rounded-2xl p-4">
          <p className="text-sm font-bold text-green-800 mb-3 flex items-center gap-2">
            <span>🛡️</span> Why you can trust this listing
          </p>
          <div className="flex flex-wrap gap-2">
            {listing.trustBadges.map((b) => (
              <TrustBadge key={b} label={b} />
            ))}
          </div>
          <p className="text-xs text-green-700 mt-3 leading-relaxed">
            This landlord's identity has been verified by IkhayaLet staff. A written lease agreement is available before you pay anything.
          </p>
        </div>

        {/* Deposit callout */}
        <div className="mx-4 mb-4 bg-blue-50 border border-blue-200 rounded-2xl p-4 flex items-start gap-3">
          <span className="text-xl flex-shrink-0">💰</span>
          <div>
            <p className="text-sm font-bold text-blue-800">Deposit: R{listing.deposit.toLocaleString()}</p>
            <p className="text-xs text-blue-700 mt-0.5 leading-relaxed">
              Deposit equals one month's rent. It is kept by the landlord and returned when you leave — if the place is in good condition. Get a receipt when you pay.
            </p>
          </div>
        </div>

        {/* Description */}
        <div className="px-4 pb-4 border-b border-gray-100">
          <h2 className="text-sm font-bold text-gray-800 mb-2">About this place</h2>
          <p className="text-sm text-gray-600 leading-relaxed">{listing.description}</p>
        </div>

        {/* Amenities */}
        <div className="px-4 py-4 border-b border-gray-100">
          <h2 className="text-sm font-bold text-gray-800 mb-3">What's included</h2>
          <div className="grid grid-cols-2 gap-2">
            {visibleAmenities.map((a) => (
              <div key={a} className="flex items-center gap-2 text-sm text-gray-700">
                <span className="text-green-500 font-bold text-base">✓</span>
                {a}
              </div>
            ))}
          </div>
          {listing.amenities.length > 4 && (
            <button
              onClick={() => setShowAllAmenities(!showAllAmenities)}
              className="mt-3 text-xs text-green-700 font-semibold"
            >
              {showAllAmenities ? 'Show less ▲' : `Show all ${listing.amenities.length} features ▼`}
            </button>
          )}
        </div>

        {/* Rules */}
        <div className="px-4 py-4 border-b border-gray-100">
          <h2 className="text-sm font-bold text-gray-800 mb-3">House rules</h2>
          <div className="space-y-2">
            {listing.rules.map((r) => (
              <div key={r} className="flex items-start gap-2 text-sm text-gray-600">
                <span className="text-amber-500 flex-shrink-0 mt-0.5">⚠️</span>
                {r}
              </div>
            ))}
          </div>
        </div>

        {/* Location & Transport */}
        <div className="px-4 py-4 border-b border-gray-100">
          <h2 className="text-sm font-bold text-gray-800 mb-3">Getting around</h2>
          <div className="space-y-2">
            {listing.transport.map((t) => (
              <div key={t} className="flex items-center gap-2 text-sm text-gray-600">
                <span>🚌</span> {t}
              </div>
            ))}
          </div>
          <div className="mt-3 space-y-2">
            {listing.nearbyLandmarks.map((l) => (
              <div key={l} className="flex items-center gap-2 text-sm text-gray-600">
                <span>📍</span> {l}
              </div>
            ))}
          </div>
        </div>

        {/* Landlord card */}
        <div className="px-4 py-4 border-b border-gray-100">
          <h2 className="text-sm font-bold text-gray-800 mb-3">Your landlord</h2>
          <button
            onClick={() => onViewLandlord(listing)}
            className="w-full bg-gray-50 rounded-2xl p-4 text-left active:scale-[0.98] transition-transform border border-gray-200"
          >
            <div className="flex items-center gap-3 mb-3">
              <Avatar initials={listing.landlord.avatar} verified={listing.landlord.idVerified} size="lg" />
              <div>
                <p className="font-bold text-gray-900">{listing.landlord.name}</p>
                <p className="text-xs text-gray-500">Member since {listing.landlord.since}</p>
                <div className="mt-1">
                  <StarRating rating={listing.landlord.rating} count={listing.landlord.reviews} size="sm" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="bg-white rounded-xl p-2.5 border border-gray-100 text-center">
                <p className="text-xs text-gray-500">Response time</p>
                <p className="text-xs font-semibold text-gray-800 mt-0.5">{listing.landlord.responseTime}</p>
              </div>
              <div className="bg-white rounded-xl p-2.5 border border-gray-100 text-center">
                <p className="text-xs text-gray-500">Properties</p>
                <p className="text-xs font-semibold text-gray-800 mt-0.5">{listing.landlord.totalListings} listings</p>
              </div>
            </div>

            <div className="flex gap-2">
              {listing.landlord.idVerified && (
                <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full font-medium">🪪 ID Verified</span>
              )}
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full font-medium">📱 Phone Verified</span>
            </div>

            <p className="text-xs text-green-700 font-semibold mt-3 text-right">View full profile →</p>
          </button>
        </div>

        {/* Reviews */}
        <div className="px-4 py-4 border-b border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-gray-800">Tenant reviews</h2>
            <StarRating rating={listing.landlord.rating} count={listing.landlord.reviews} size="sm" />
          </div>
          <div className="space-y-3">
            {listing.reviews.map((review, i) => (
              <div key={i} className="bg-gray-50 rounded-xl p-3">
                <div className="flex items-center gap-2 mb-2">
                  <Avatar initials={review.avatar} size="sm" />
                  <div>
                    <div className="flex items-center gap-1">
                      <p className="text-xs font-semibold text-gray-800">{review.name}</p>
                      {review.verified && (
                        <span className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full">✓ Verified tenant</span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500">{review.date}</p>
                  </div>
                  <div className="ml-auto">
                    <StarRating rating={review.rating} size="sm" />
                  </div>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">"{review.text}"</p>
              </div>
            ))}
          </div>
        </div>

        {/* Safety tips */}
        <div className="px-4 py-4">
          <button
            onClick={() => setShowSafetyTips(!showSafetyTips)}
            className="w-full flex items-center justify-between text-sm font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3"
          >
            <span className="flex items-center gap-2">⚠️ Safety tips before you visit</span>
            <span>{showSafetyTips ? '▲' : '▼'}</span>
          </button>
          {showSafetyTips && (
            <div className="bg-amber-50 border border-amber-200 border-t-0 rounded-b-xl px-4 pb-4 space-y-2">
              {[
                'Always visit the property before paying any money',
                'Never pay a deposit before seeing a signed lease',
                'Bring a friend or family member to the viewing',
                'Get a receipt for every payment you make',
                'Check the landlord\'s ID matches their IkhayaLet profile',
                'Report any suspicious landlords to IkhayaLet immediately',
              ].map((tip) => (
                <div key={tip} className="flex items-start gap-2 text-xs text-amber-800">
                  <span className="flex-shrink-0 mt-0.5">•</span>
                  {tip}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bottom action bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3">
        <div className="flex gap-3">
          <div className="flex-1">
            <p className="text-xs text-gray-500">Monthly rent</p>
            <p className="text-lg font-extrabold text-green-700">R{listing.price.toLocaleString()}</p>
          </div>
          <button
            onClick={() => onContact(listing)}
            className="flex-1 bg-green-600 text-white font-bold py-3.5 rounded-2xl text-sm active:scale-95 transition-transform"
          >
            📞 Contact Landlord
          </button>
        </div>
      </div>
    </div>
  );
}
