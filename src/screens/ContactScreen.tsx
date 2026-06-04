import { useState } from 'react';
import { type Listing } from '../data/listings';
import Avatar from '../components/Avatar';
import StarRating from '../components/StarRating';

type Props = {
  listing: Listing;
  onBack: () => void;
};

type Step = 'message' | 'safety' | 'sent';

export default function ContactScreen({ listing, onBack }: Props) {
  const [step, setStep] = useState<Step>('message');
  const [message, setMessage] = useState(
    `Hi ${listing.landlord.name.split(' ')[0]}, I saw your listing for "${listing.title}" on IkhayaLet. I am interested. When can I view the property?`
  );
  const [viewingDate, setViewingDate] = useState('');
  const [safetyChecked, setSafetyChecked] = useState(false);

  if (step === 'sent') {
    return <SentScreen listing={listing} onBack={onBack} />;
  }

  if (step === 'safety') {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <div className="bg-white border-b border-gray-100 sticky top-0 z-10">
          <div className="flex items-center gap-3 px-4 pt-8 pb-4">
            <button onClick={() => setStep('message')} className="text-gray-600 text-2xl font-light">‹</button>
            <h1 className="font-bold text-gray-900 text-base">Before You Go</h1>
          </div>
        </div>

        <div className="flex-1 px-4 py-4 overflow-y-auto pb-24">
          <div className="text-center mb-6">
            <div className="text-5xl mb-3">🛡️</div>
            <h2 className="text-xl font-extrabold text-gray-900">Stay Safe</h2>
            <p className="text-sm text-gray-500 mt-1 leading-relaxed">
              Please read these tips before visiting or paying anything
            </p>
          </div>

          <div className="space-y-3">
            {safetyTips.map((tip, i) => (
              <div key={i} className={`rounded-2xl p-4 border ${tip.urgent ? 'bg-red-50 border-red-200' : 'bg-gray-50 border-gray-200'}`}>
                <div className="flex items-start gap-3">
                  <span className="text-xl flex-shrink-0">{tip.icon}</span>
                  <div>
                    <p className={`text-sm font-bold ${tip.urgent ? 'text-red-800' : 'text-gray-800'}`}>{tip.title}</p>
                    <p className={`text-xs mt-0.5 leading-relaxed ${tip.urgent ? 'text-red-600' : 'text-gray-500'}`}>{tip.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 bg-amber-50 border border-amber-300 rounded-2xl p-4">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={safetyChecked}
                onChange={(e) => setSafetyChecked(e.target.checked)}
                className="mt-1 w-5 h-5 accent-green-600 flex-shrink-0"
              />
              <p className="text-sm text-amber-800 leading-relaxed font-medium">
                I have read and understood the safety tips. I will not pay any money before viewing the property and signing a lease.
              </p>
            </label>
          </div>

          {/* Emergency contact */}
          <div className="mt-4 bg-red-50 border border-red-200 rounded-2xl p-4">
            <p className="text-sm font-bold text-red-800 mb-2">Emergency contacts</p>
            <div className="space-y-1">
              <p className="text-xs text-red-700">🚔 SAPS: 10111</p>
              <p className="text-xs text-red-700">🆘 IkhayaLet Safety Line: 0800 123 456 (free)</p>
            </div>
          </div>
        </div>

        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3">
          <button
            onClick={() => { if (safetyChecked) setStep('sent'); }}
            disabled={!safetyChecked}
            className={`w-full font-bold py-4 rounded-2xl text-sm transition-all ${
              safetyChecked
                ? 'bg-green-600 text-white active:scale-95'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            {safetyChecked ? '✅ Send Message to Landlord' : 'Please confirm you read the tips'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="flex items-center gap-3 px-4 pt-8 pb-4">
          <button onClick={onBack} className="text-gray-600 text-2xl font-light">‹</button>
          <h1 className="font-bold text-gray-900 text-base">Contact Landlord</h1>
        </div>
      </div>

      <div className="flex-1 px-4 py-4 overflow-y-auto pb-28">
        {/* Landlord info */}
        <div className="bg-green-50 border border-green-200 rounded-2xl p-4 mb-4 flex items-center gap-3">
          <Avatar initials={listing.landlord.avatar} verified={listing.landlord.idVerified} size="lg" />
          <div>
            <p className="font-bold text-gray-900">{listing.landlord.name}</p>
            <StarRating rating={listing.landlord.rating} count={listing.landlord.reviews} size="sm" />
            <p className="text-xs text-green-700 mt-1">{listing.landlord.responseTime}</p>
          </div>
        </div>

        {/* Listing summary */}
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-3 mb-4 flex gap-3 items-center">
          <img src={listing.image} alt={listing.title} className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
          <div>
            <p className="text-xs font-semibold text-gray-800 leading-tight">{listing.title}</p>
            <p className="text-xs text-gray-500">📍 {listing.location}</p>
            <p className="text-sm font-bold text-green-700 mt-0.5">R{listing.price.toLocaleString()}/mo</p>
          </div>
        </div>

        {/* Message */}
        <div className="mb-4">
          <label className="block text-sm font-bold text-gray-800 mb-2">Your message</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={5}
            className="w-full border border-gray-300 rounded-xl px-3 py-3 text-sm text-gray-800 outline-none focus:border-green-500 resize-none leading-relaxed"
          />
          <p className="text-xs text-gray-400 mt-1">{message.length}/500 characters</p>
        </div>

        {/* Viewing date */}
        <div className="mb-4">
          <label className="block text-sm font-bold text-gray-800 mb-2">Preferred viewing date (optional)</label>
          <input
            type="date"
            value={viewingDate}
            onChange={(e) => setViewingDate(e.target.value)}
            className="w-full border border-gray-300 rounded-xl px-3 py-3 text-sm text-gray-700 outline-none focus:border-green-500"
          />
        </div>

        {/* Contact options */}
        <div className="mb-4">
          <p className="text-sm font-bold text-gray-800 mb-2">How would you like to contact them?</p>
          <div className="grid grid-cols-2 gap-2">
            <a
              href={`tel:${listing.landlord.phone}`}
              className="flex items-center gap-2 justify-center bg-blue-600 text-white rounded-xl py-3 text-sm font-semibold"
            >
              <span>📞</span> Call Now
            </a>
            <a
              href={`https://wa.me/27${listing.landlord.phone.replace(/\D/g, '').slice(1)}?text=${encodeURIComponent(message)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 justify-center bg-[#25D366] text-white rounded-xl py-3 text-sm font-semibold"
            >
              <span>💬</span> WhatsApp
            </a>
          </div>
        </div>

        {/* Trust reminder */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex gap-2">
          <span className="text-sm flex-shrink-0">⚠️</span>
          <p className="text-xs text-amber-800 leading-relaxed">
            <strong>Never pay before visiting.</strong> IkhayaLet will never ask you to pay via EFT to an unknown account. Always get a receipt and a signed lease.
          </p>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3">
        <button
          onClick={() => setStep('safety')}
          className="w-full bg-green-600 text-white font-bold py-4 rounded-2xl text-sm active:scale-95 transition-transform"
        >
          Continue — Review Safety Tips →
        </button>
      </div>
    </div>
  );
}

function SentScreen({ listing, onBack }: { listing: Listing; onBack: () => void }) {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 text-center">
      <div className="text-6xl mb-4 animate-bounce">✅</div>
      <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Message Sent!</h2>
      <p className="text-gray-500 text-sm mb-6 leading-relaxed">
        Your message has been sent to <strong>{listing.landlord.name}</strong>.<br />
        They usually respond {listing.landlord.responseTime.toLowerCase()}.
      </p>

      <div className="w-full bg-green-50 border border-green-200 rounded-2xl p-4 text-left mb-4">
        <p className="text-sm font-bold text-green-800 mb-2">What happens next?</p>
        <div className="space-y-2">
          {[
            `${listing.landlord.name} will contact you to arrange a viewing`,
            'Visit the property and confirm everything matches the listing',
            'Sign a lease agreement before paying any money',
            'Get a receipt for your deposit',
          ].map((step, i) => (
            <div key={i} className="flex items-start gap-2 text-xs text-green-700">
              <span className="bg-green-600 text-white w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-xs">{i + 1}</span>
              {step}
            </div>
          ))}
        </div>
      </div>

      <div className="w-full bg-amber-50 border border-amber-200 rounded-xl p-3 mb-6 flex gap-2">
        <span>🚨</span>
        <p className="text-xs text-amber-800 leading-relaxed">
          If you experience any problems, call our free safety line: <strong>0800 123 456</strong>
        </p>
      </div>

      <button
        onClick={onBack}
        className="w-full bg-green-600 text-white font-bold py-4 rounded-2xl text-sm"
      >
        ← Back to Listings
      </button>
    </div>
  );
}

const safetyTips = [
  {
    icon: '🚫',
    title: 'Never pay before viewing',
    body: 'Do not pay any deposit or rent before you have physically visited the property and confirmed it exists.',
    urgent: true,
  },
  {
    icon: '📄',
    title: 'Demand a lease agreement',
    body: 'A proper landlord will always provide a written lease. Do not accept any arrangement that is only verbal.',
    urgent: false,
  },
  {
    icon: '🧑‍🤝‍🧑',
    title: 'Bring someone with you',
    body: 'When visiting, take a friend, family member, or neighbour with you — especially the first time.',
    urgent: false,
  },
  {
    icon: '🪪',
    title: 'Check the landlord\'s ID',
    body: 'Ask to see their ID and check it matches their IkhayaLet profile. Verified landlords will not mind.',
    urgent: false,
  },
  {
    icon: '🧾',
    title: 'Always get a receipt',
    body: 'Get a written receipt for every payment — deposit, first month\'s rent, and any other fees.',
    urgent: false,
  },
  {
    icon: '📸',
    title: 'Take photos on move-in',
    body: 'Photograph the condition of the room when you move in. This protects your deposit when you leave.',
    urgent: false,
  },
];
