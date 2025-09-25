import Listing from './Listing';
import listingData from './data.json';
import './App.css';

interface Product {
  listing_id: number;
  url: string;
  MainImage: { url_570xN: string };
  title: string;
  currency_code: string;
  price: string;
  quantity: number;
}

function App() {
  return (
    <div className="App">
      <Listing items={listingData as Product[]} />
    </div>
  );
}

export default App;