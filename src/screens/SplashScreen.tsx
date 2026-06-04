type Props = {
  onGetStarted: (role: 'tenant' | 'landlord') => void;
};

export default function SplashScreen({ onGetStarted }: Props) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-green-700 via-green-600 to-emerald-500 text-white pt-12 pb-16 px-5 text-center overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/4" />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur rounded-full px-3 py-1 text-xs font-medium mb-4">
            <span>🇿🇦</span>
            <span>Built for South African townships</span>
          </div>

          <div className="text-5xl mb-3">🏘️</div>
          <h1 className="text-3xl font-extrabold tracking-tight mb-2 leading-tight">
            IkhayaLet
          </h1>
          <p className="text-white/90 text-base font-medium mb-1">
            "Ikhaya" means <em>home</em> in Zulu & Xhosa
          </p>
          <p className="text-white/75 text-sm mt-2 max-w-xs mx-auto leading-relaxed">
            Find and list rental rooms & flats in your township — safely, cheaply, and with people you can trust.
          </p>
        </div>
      </div>

      {/* Trust pillars */}
      <div className="px-5 -mt-5 relative z-10">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-5 grid grid-cols-3 gap-3 text-center">
          <div>
            <div className="text-2xl mb-1">🪪</div>
            <p className="text-xs font-semibold text-gray-700 leading-tight">ID-Verified Landlords</p>
          </div>
          <div className="border-x border-gray-100">
            <div className="text-2xl mb-1">📄</div>
            <p className="text-xs font-semibold text-gray-700 leading-tight">Lease Contracts Provided</p>
          </div>
          <div>
            <div className="text-2xl mb-1">⭐</div>
            <p className="text-xs font-semibold text-gray-700 leading-tight">Real Tenant Reviews</p>
          </div>
        </div>
      </div>

      {/* Role selection */}
      <div className="px-5 mt-6 flex-1 flex flex-col gap-4">
        <p className="text-center text-sm font-medium text-gray-500">I am looking to…</p>

        <button
          onClick={() => onGetStarted('tenant')}
          className="cursor-pointer w-full bg-green-600 text-white rounded-2xl p-5 text-left flex items-center gap-4 shadow-md active:scale-[0.98] transition-transform"
        >
          <div className="text-3xl">🔍</div>
          <div>
            <p className="font-bold text-base">Find a Place to Rent</p>
            <p className="text-green-100 text-sm">Browse verified rooms & flats near you</p>
          </div>
          <span className="ml-auto text-xl">›</span>
        </button>

        <button
          onClick={() => onGetStarted('landlord')}
          className="cursor-pointer w-full bg-white border-2 border-green-600 text-green-700 rounded-2xl p-5 text-left flex items-center gap-4 active:scale-[0.98] transition-transform"
        >
          <div className="text-3xl">🏠</div>
          <div>
            <p className="font-bold text-base">List My Property</p>
            <p className="text-gray-500 text-sm">Reach trustworthy tenants in your area</p>
          </div>
          <span className="ml-auto text-xl text-green-600">›</span>
        </button>
      </div>

      {/* Bottom trust note */}
      <div className="px-5 py-6 mt-4">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3">
          <span className="text-xl flex-shrink-0">🔒</span>
          <div>
            <p className="text-xs font-bold text-amber-800">Your safety is our priority</p>
            <p className="text-xs text-amber-700 mt-0.5 leading-relaxed">
              We verify all landlords before they can list. Report any suspicious listings and we respond within 24 hours.
            </p>
          </div>
        </div>
      </div>

      {/* Data-saving note */}
      <p className="text-center text-xs text-gray-400 pb-5">
        📶 Designed for low data use · Works on all Android phones
      </p>
    </div>
  );
}
