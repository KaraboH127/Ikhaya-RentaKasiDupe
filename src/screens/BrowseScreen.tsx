import { useState } from 'react';
import { listings, townships, priceRanges, type Listing } from '../data/listings';
import TrustBadge from '../components/TrustBadge';
import StarRating from '../components/StarRating';
import Avatar from '../components/Avatar';

type Props = {
  onSelectListing: (listing: Listing) => void;
  onListProperty: () => void;
};

export default function BrowseScreen({ onSelectListing, onListProperty }: Props) {
  const [selectedTownship, setSelectedTownship] = useState('All Areas');
  const [selectedPrice, setSelectedPrice] = useState(0);
  const [selectedType, setSelectedType] = useState('All');
  const [searchText, setSearchText] = useState('');

  const priceFilter = priceRanges[selectedPrice];

  const filtered = listings.filter((l) => {
    const matchesTownship = selectedTownship === 'All Areas' || l.township === selectedTownship;
    const matchesPrice = l.price >= priceFilter.min && l.price <= priceFilter.max;
    const matchesType = selectedType === 'All' || l.type === selectedType;
    const matchesSearch =
      searchText === '' ||
      l.title.toLowerCase().includes(searchText.toLowerCase()) ||
      l.location.toLowerCase().includes(searchText.toLowerCase()) ||
      l.township.toLowerCase().includes(searchText.toLowerCase());
    return matchesTownship && matchesPrice && matchesType && matchesSearch;
  });

  const types = ['All', 'Room', 'Bachelor Flat', 'House', 'Garage Conversion', 'Wendy House'];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-green-700 pt-8 pb-4 px-4 sticky top-0 z-20">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h1 className="text-white font-bold text-lg leading-tight">IkhayaLet 🏘️</h1>
            <p className="text-green-200 text-xs">Verified rentals near you</p>
          </div>
          <button
            onClick={onListProperty}
            className="cursor-pointer bg-white text-green-700 text-xs font-bold px-3 py-2 rounded-xl active:scale-95 transition-transform"
          >
            + List Property
          </button>
        </div>

        {/* Search bar */}
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
          <input
            type="text"
            placeholder="Search area, township..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="w-full bg-white rounded-xl pl-9 pr-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 outline-none border border-gray-200"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 space-y-3 sticky top-[112px] z-10">
        {/* Township filter */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
          {townships.map((t) => (
            <button
              key={t}
              onClick={() => setSelectedTownship(t)}
              className={`cursor-pointer flex-shrink-0 text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
                selectedTownship === t
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Type + price filter row */}
        <div className="flex gap-2">
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="cursor-pointer flex-1 text-xs bg-gray-100 rounded-xl px-3 py-2 text-gray-700 outline-none"
          >
            {types.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <select
            value={selectedPrice}
            onChange={(e) => setSelectedPrice(Number(e.target.value))}
            className="cursor-pointer flex-1 text-xs bg-gray-100 rounded-xl px-3 py-2 text-gray-700 outline-none"
          >
            {priceRanges.map((p, i) => (
              <option key={p.label} value={i}>{p.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Results count */}
      <div className="px-4 pt-3 pb-1">
        <p className="text-xs text-gray-500 font-medium">
          {filtered.length} place{filtered.length !== 1 ? 's' : ''} found
          {selectedTownship !== 'All Areas' ? ` in ${selectedTownship}` : ''}
        </p>
      </div>

      {/* Listings */}
      <div className="px-4 pb-24 space-y-4">
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-5xl mb-3">🏚️</div>
            <p className="text-gray-600 font-semibold">No listings found</p>
            <p className="text-gray-400 text-sm mt-1">Try changing your filters</p>
          </div>
        ) : (
          filtered.map((listing) => (
            <ListingCard key={listing.id} listing={listing} onSelect={() => onSelectListing(listing)} />
          ))
        )}
      </div>

      {/* Bottom CTA bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3 max-w-md mx-auto">
        <div className="flex items-center gap-3">
          <div className="flex-1 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 flex items-center gap-2">
            <span className="text-sm">🪪</span>
            <p className="text-xs text-amber-800 font-medium leading-tight">All landlords ID-verified by IkhayaLet</p>
          </div>
          <button
            onClick={onListProperty}
            className="cursor-pointer bg-green-600 text-white text-xs font-bold px-4 py-3 rounded-xl flex-shrink-0"
          >
            List Room
          </button>
        </div>
      </div>
    </div>
  );
}

function ListingCard({ listing, onSelect }: { listing: Listing; onSelect: () => void }) {
  return (
    <button
      onClick={onSelect}
      className="w-full bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 text-left active:scale-[0.99] transition-transform"
    >
      {/* Image */}
      <div className="relative cursor-pointer">
        <img
          src={listing.image}
          alt={listing.title}
          className="w-full h-44 object-cover"
          loading="lazy"
        />
        {/* Price pill */}
        <div className="absolute bottom-2 left-2 bg-green-700 text-white text-sm font-bold px-3 py-1 rounded-full">
          R{listing.price.toLocaleString()}/mo
        </div>
        {/* Available badge */}
        {listing.available && (
          <div className="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
            ✓ Available
          </div>
        )}
        {/* Verified landlord badge */}
        {listing.landlord.idVerified && (
          <div className="absolute top-2 left-2 bg-white/90 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
            🪪 ID Verified
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 cursor-pointer">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <p className="text-xs font-medium text-green-700 uppercase tracking-wide">{listing.type}</p>
            <h3 className="font-bold text-gray-900 text-sm leading-snug mt-0.5">{listing.title}</h3>
          </div>
        </div>

        {/* Location */}
        <p className="text-xs text-gray-500 flex items-center gap-1 mb-3">
          📍 {listing.location}
        </p>

        {/* Trust badges */}
        <div className="flex flex-wrap gap-1 mb-3">
          {listing.trustBadges.slice(0, 3).map((b) => (
            <TrustBadge key={b} label={b} size="sm" />
          ))}
        </div>

        {/* Landlord row */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <Avatar initials={listing.landlord.avatar} verified={listing.landlord.idVerified} size="sm" />
            <div>
              <p className="text-xs font-semibold text-gray-800">{listing.landlord.name}</p>
              <p className="text-xs text-gray-500">On IkhayaLet since {listing.landlord.since}</p>
            </div>
          </div>
          <StarRating rating={listing.landlord.rating} count={listing.landlord.reviews} size="sm" />
        </div>
      </div>
    </button>
  );
}
