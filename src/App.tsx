import Listing from './Listing';
import listingData from './data.json';
import type { Product } from './models';
import './App.css';

const activeListingData = listingData.filter((item) => item.state === 'active');

const catalog: Product[] = [];

activeListingData.forEach((item) => {
  catalog.push({
    listing_id: item.listing_id,
    url: item.url || '',
    MainImage: { url_570xN: item.MainImage?.url_570xN || '' },
    title: item.title || '',
    currency_code: item.currency_code || '',
    price: item.price || '',
    quantity: item.quantity || 0,
  });
});

function App() {
  return (
    <div className="App">
      <Listing items={catalog} />
    </div>
  );
}

export default App;