import { useState } from 'react';

type Props = {
  onBack: () => void;
};

type Step = 'intro' | 'details' | 'trust' | 'preview' | 'submitted';

export default function ListPropertyScreen({ onBack }: Props) {
  const [step, setStep] = useState<Step>('intro');
  const [form, setForm] = useState({
    type: '',
    title: '',
    price: '',
    deposit: '',
    area: '',
    description: '',
    amenities: [] as string[],
    hasLease: false,
    idVerified: false,
    phone: '',
  });

  const update = (key: string, value: unknown) => setForm((f) => ({ ...f, [key]: value }));

  const toggleAmenity = (a: string) => {
    setForm((f) => ({
      ...f,
      amenities: f.amenities.includes(a) ? f.amenities.filter((x) => x !== a) : [...f.amenities, a],
    }));
  };

  if (step === 'submitted') return <SubmittedScreen onBack={onBack} />;

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="flex items-center gap-3 px-4 pt-8 pb-4">
          <button onClick={step === 'intro' ? onBack : () => setStep(step === 'details' ? 'intro' : step === 'trust' ? 'details' : 'trust')}
            className="text-gray-600 text-2xl font-light">‹</button>
          <div className="flex-1">
            <h1 className="font-bold text-gray-900 text-base">List Your Property</h1>
            <div className="flex gap-1 mt-1">
              {(['intro', 'details', 'trust', 'preview'] as Step[]).map((s, i) => (
                <div key={s} className={`h-1 flex-1 rounded-full transition-colors ${
                  ['intro', 'details', 'trust', 'preview'].indexOf(step) >= i ? 'bg-green-600' : 'bg-gray-200'
                }`} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-28">
        {step === 'intro' && (
          <div className="px-4 py-6">
            <div className="text-center mb-8">
              <div className="text-5xl mb-3">🏠</div>
              <h2 className="text-xl font-extrabold text-gray-900">Reach real tenants</h2>
              <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                Your listing will be seen by people in your area who are looking for a safe place to stay.
              </p>
            </div>

            <div className="space-y-3 mb-6">
              {landlordBenefits.map((b) => (
                <div key={b.title} className="flex items-start gap-3 bg-gray-50 rounded-2xl p-4 border border-gray-100">
                  <span className="text-2xl flex-shrink-0">{b.icon}</span>
                  <div>
                    <p className="text-sm font-bold text-gray-800">{b.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{b.body}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* What you need */}
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-6">
              <p className="text-sm font-bold text-blue-800 mb-2">What you will need</p>
              <div className="space-y-1">
                {['Your South African ID or passport', 'Photos of the property (optional but recommended)', 'Details about what is included (water, electricity, etc.)', 'Your contact number'].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs text-blue-700">
                    <span>✓</span> {item}
                  </div>
                ))}
              </div>
            </div>

            <p className="text-center text-xs text-gray-500 mb-4">
              Listing is <strong>100% free</strong> · No hidden charges
            </p>
          </div>
        )}

        {step === 'details' && (
          <div className="px-4 py-4 space-y-5">
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-2">Property type *</label>
              <div className="grid grid-cols-2 gap-2">
                {['Room', 'Bachelor Flat', 'House', 'Garage Conversion', 'Wendy House', 'Other'].map((t) => (
                  <button
                    key={t}
                    onClick={() => update('type', t)}
                    className={`py-3 px-3 rounded-xl border-2 text-sm font-medium transition-colors ${
                      form.type === t ? 'border-green-600 bg-green-50 text-green-800' : 'border-gray-200 text-gray-600'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-800 mb-2">Listing title *</label>
              <input
                type="text"
                placeholder="e.g. Neat single room in Khayelitsha – water included"
                value={form.title}
                onChange={(e) => update('title', e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-3 py-3 text-sm outline-none focus:border-green-500"
              />
              <p className="text-xs text-gray-400 mt-1">Be honest and specific — it builds trust</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">Monthly rent (R) *</label>
                <input
                  type="number"
                  placeholder="e.g. 1800"
                  value={form.price}
                  onChange={(e) => update('price', e.target.value)}
                  className="w-full border border-gray-300 rounded-xl px-3 py-3 text-sm outline-none focus:border-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">Deposit (R) *</label>
                <input
                  type="number"
                  placeholder="e.g. 1800"
                  value={form.deposit}
                  onChange={(e) => update('deposit', e.target.value)}
                  className="w-full border border-gray-300 rounded-xl px-3 py-3 text-sm outline-none focus:border-green-500"
                />
              </div>
            </div>
            <p className="text-xs text-gray-400 -mt-3">Deposit is usually equal to one month's rent</p>

            <div>
              <label className="block text-sm font-bold text-gray-800 mb-2">Location / Area *</label>
              <input
                type="text"
                placeholder="e.g. Khayelitsha, Site B, Cape Town"
                value={form.area}
                onChange={(e) => update('area', e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-3 py-3 text-sm outline-none focus:border-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-800 mb-2">What is included? *</label>
              <div className="flex flex-wrap gap-2">
                {amenityOptions.map((a) => (
                  <button
                    key={a}
                    onClick={() => toggleAmenity(a)}
                    className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-colors ${
                      form.amenities.includes(a) ? 'bg-green-600 text-white border-green-600' : 'bg-white text-gray-600 border-gray-300'
                    }`}
                  >
                    {a}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-800 mb-2">Describe your property</label>
              <textarea
                placeholder="Tell tenants about the place — be honest about size, condition, neighbours, and what makes your property special..."
                value={form.description}
                onChange={(e) => update('description', e.target.value)}
                rows={4}
                className="w-full border border-gray-300 rounded-xl px-3 py-3 text-sm outline-none focus:border-green-500 resize-none leading-relaxed"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-800 mb-2">Your phone number *</label>
              <input
                type="tel"
                placeholder="e.g. 071 234 5678"
                value={form.phone}
                onChange={(e) => update('phone', e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-3 py-3 text-sm outline-none focus:border-green-500"
              />
            </div>
          </div>
        )}

        {step === 'trust' && (
          <div className="px-4 py-4 space-y-4">
            <div className="text-center py-4">
              <div className="text-4xl mb-2">🛡️</div>
              <h2 className="text-lg font-extrabold text-gray-900">Get verified — get more tenants</h2>
              <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                Verified landlords get 3× more enquiries. It's free and quick.
              </p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-2xl p-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.idVerified}
                  onChange={(e) => update('idVerified', e.target.checked)}
                  className="mt-1 w-5 h-5 accent-green-600 flex-shrink-0"
                />
                <div>
                  <p className="text-sm font-bold text-green-800">🪪 Submit my SA ID for verification</p>
                  <p className="text-xs text-green-700 mt-0.5 leading-relaxed">
                    We will verify your identity offline or via a video call. This earns you the green "ID Verified" badge and is FREE.
                  </p>
                </div>
              </label>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.hasLease}
                  onChange={(e) => update('hasLease', e.target.checked)}
                  className="mt-1 w-5 h-5 accent-blue-600 flex-shrink-0"
                />
                <div>
                  <p className="text-sm font-bold text-blue-800">📄 I will provide a lease agreement</p>
                  <p className="text-xs text-blue-700 mt-0.5 leading-relaxed">
                    A lease protects both you and the tenant. If you don't have one, IkhayaLet can provide a free template.
                  </p>
                </div>
              </label>
            </div>

            {/* Landlord rights */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
              <p className="text-sm font-bold text-amber-800 mb-2">📋 Your rights as a landlord</p>
              <div className="space-y-1">
                {[
                  'You may require 1 month deposit',
                  'You may set reasonable house rules',
                  'You may screen tenants before accepting',
                  'You must give 1 month written notice to end a lease',
                  'You may not evict a tenant without a court order',
                ].map((r) => (
                  <div key={r} className="flex items-start gap-2 text-xs text-amber-800">
                    <span className="flex-shrink-0">•</span>{r}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4">
              <p className="text-sm font-bold text-gray-800 mb-2">📋 IkhayaLet Code of Conduct</p>
              <p className="text-xs text-gray-600 leading-relaxed">
                By listing on IkhayaLet, you agree to be honest about your property, provide a written lease, not discriminate against tenants, and respond to tenant concerns within 24 hours.
              </p>
            </div>
          </div>
        )}

        {step === 'preview' && (
          <div className="px-4 py-4">
            <div className="text-center mb-5">
              <h2 className="text-lg font-extrabold text-gray-900">Review your listing</h2>
              <p className="text-sm text-gray-500 mt-1">This is what tenants will see</p>
            </div>

            <div className="bg-white rounded-2xl border-2 border-green-200 overflow-hidden shadow-sm mb-4">
              <div className="bg-gray-100 h-32 flex items-center justify-center">
                <div className="text-center text-gray-400">
                  <p className="text-2xl">📷</p>
                  <p className="text-xs mt-1">Add photos after listing</p>
                </div>
              </div>
              <div className="p-4">
                <p className="text-xs font-medium text-green-700 uppercase">{form.type || 'Room'}</p>
                <h3 className="font-bold text-gray-900 text-sm mt-1 leading-snug">{form.title || 'Your listing title'}</h3>
                <p className="text-xs text-gray-500 mt-1">📍 {form.area || 'Your area'}</p>
                <p className="text-xl font-extrabold text-green-700 mt-2">R{parseInt(form.price || '0').toLocaleString()}/mo</p>
                <div className="flex flex-wrap gap-1 mt-3">
                  {form.hasLease && <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full border border-blue-200">📄 Lease Contract</span>}
                  {form.idVerified && <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full border border-green-200">🪪 ID Verified</span>}
                  {form.amenities.slice(0, 2).map((a) => (
                    <span key={a} className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full border border-gray-200">{a}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-xl p-3 text-center">
              <p className="text-xs text-green-800 font-medium">
                ✅ Your listing will be reviewed within 24 hours before going live
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3">
        <button
          onClick={() => {
            if (step === 'intro') setStep('details');
            else if (step === 'details') setStep('trust');
            else if (step === 'trust') setStep('preview');
            else if (step === 'preview') setStep('submitted');
          }}
          className="w-full bg-green-600 text-white font-bold py-4 rounded-2xl text-sm active:scale-95 transition-transform"
        >
          {step === 'intro' ? 'Start Listing — It\'s Free →' :
           step === 'details' ? 'Next: Verify Your Identity →' :
           step === 'trust' ? 'Preview My Listing →' :
           'Submit for Review ✅'}
        </button>
      </div>
    </div>
  );
}

function SubmittedScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 text-center">
      <div className="text-6xl mb-4">🎉</div>
      <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Listing Submitted!</h2>
      <p className="text-gray-500 text-sm mb-6 leading-relaxed">
        We will review your listing within <strong>24 hours</strong> and contact you on your number to confirm.
      </p>

      <div className="w-full bg-green-50 border border-green-200 rounded-2xl p-4 text-left mb-4">
        <p className="text-sm font-bold text-green-800 mb-2">What happens next?</p>
        <div className="space-y-2">
          {[
            'IkhayaLet reviews your listing for accuracy',
            'We may call you to verify your identity',
            'Your listing goes live within 24 hours',
            'Interested tenants will contact you directly',
          ].map((step, i) => (
            <div key={i} className="flex items-start gap-2 text-xs text-green-700">
              <span className="bg-green-600 text-white w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 font-bold">{i + 1}</span>
              {step}
            </div>
          ))}
        </div>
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

const amenityOptions = [
  'Water Included', 'Electricity Included', 'Pre-paid Meter', 'WiFi Available',
  'Own Bathroom', 'Shared Bathroom', 'Own Kitchen', 'Shared Kitchen',
  'Secure Gate', 'Yard Access', 'Parking', 'Furnished',
];

const landlordBenefits = [
  {
    icon: '🔍',
    title: 'Be found by serious tenants',
    body: 'People in your area searching for a room will see your listing first.',
  },
  {
    icon: '🛡️',
    title: 'Build trust before they arrive',
    body: 'Your verified badge and reviews mean tenants feel safe before they even call you.',
  },
  {
    icon: '📱',
    title: 'Tenants contact you directly',
    body: 'Via call or WhatsApp — no middleman, no commission fees.',
  },
  {
    icon: '💸',
    title: 'Completely free to list',
    body: 'IkhayaLet charges no listing fees. We make money only from premium features.',
  },
];
