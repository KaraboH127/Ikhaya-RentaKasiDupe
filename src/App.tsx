import { useState } from 'react';
import SplashScreen from './screens/SplashScreen';
import BrowseScreen from './screens/BrowseScreen';
import ListingDetailScreen from './screens/ListingDetailScreen';
import LandlordProfileScreen from './screens/LandlordProfileScreen';
import ContactScreen from './screens/ContactScreen';
import ListPropertyScreen from './screens/ListPropertyScreen';
import { type Listing } from './data/listings';

type Screen =
  | { name: 'splash' }
  | { name: 'browse'; role: 'tenant' | 'landlord' }
  | { name: 'detail'; listing: Listing }
  | { name: 'landlord'; listing: Listing }
  | { name: 'contact'; listing: Listing }
  | { name: 'list' };

export default function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'splash' });

  const go = (s: Screen) => setScreen(s);

  return (
    <div className="max-w-md mx-auto min-h-screen bg-white relative overflow-x-hidden">
      {screen.name === 'splash' && (
        <SplashScreen
          onGetStarted={(role) => go({ name: 'browse', role })}
        />
      )}

      {screen.name === 'browse' && (
        <BrowseScreen
          onSelectListing={(listing) => go({ name: 'detail', listing })}
          onListProperty={() => go({ name: 'list' })}
        />
      )}

      {screen.name === 'detail' && (
        <ListingDetailScreen
          listing={screen.listing}
          onBack={() => go({ name: 'browse', role: 'tenant' })}
          onContact={(listing) => go({ name: 'contact', listing })}
          onViewLandlord={(listing) => go({ name: 'landlord', listing })}
        />
      )}

      {screen.name === 'landlord' && (
        <LandlordProfileScreen
          listing={screen.listing}
          onBack={() => go({ name: 'detail', listing: screen.listing })}
          onContact={(listing) => go({ name: 'contact', listing })}
          onSelectListing={(listing) => go({ name: 'detail', listing })}
        />
      )}

      {screen.name === 'contact' && (
        <ContactScreen
          listing={screen.listing}
          onBack={() => go({ name: 'browse', role: 'tenant' })}
        />
      )}

      {screen.name === 'list' && (
        <ListPropertyScreen
          onBack={() => go({ name: 'browse', role: 'landlord' })}
        />
      )}
    </div>
  );
}
