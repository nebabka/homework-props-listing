interface MainImage {
  url_570xN: string;
}

interface Product {
  listing_id: number;
  url: string;
  MainImage: MainImage;
  title: string;
  currency_code: string;
  price: string;
  quantity: number;
}

interface ListingProps {
  items: Product[];
}

const formatPrice = (price: string | number | undefined, currencyCode: string): string => {
  if (price === undefined || price === null) {
    return 'Price not available';
  }

  const priceNum = typeof price === 'string' ? parseFloat(price) : price;

  if (isNaN(priceNum)) {
    return 'Invalid price';
  }

  const formattedPrice = priceNum.toFixed(2);

  switch (currencyCode) {
    case 'USD':
      return `$${formattedPrice}`;
    case 'EUR':
      return `€${formattedPrice}`;
    default:
      return `${formattedPrice} ${currencyCode}`;
  }
};

const getQuantityClassName = (quantity: number | undefined): string => {
  if (quantity === undefined) {
    return 'level-low';
  }
  if (quantity <= 10) {
    return 'level-low';
  }
  if (quantity <= 20) {
    return 'level-medium';
  }
  return 'level-high';
};

const Listing: React.FC<ListingProps> = ({ items }) => {
  console.log('Items received in Listing.tsx:', items);
  return (
    <div className="item-list">
      {items.map((item) => {
        const formattedPrice = formatPrice(item.price, item.currency_code);
        const quantityClass = getQuantityClassName(item.quantity);

        return (
          <div key={item.listing_id} className="item">
            <div className="item-image">
              <a href={item.url}>
                {item.MainImage?.url_570xN && (
                  <img src={item.MainImage.url_570xN} alt={item.title || 'Listing image'} />
                )}
              </a>
            </div>

            <div className="item-details">
              <p className="item-title">
                {item.title
                  ? item.title.length > 50
                    ? item.title.substring(0, 50) + '...'
                    : item.title
                  : 'No title available'}
              </p>
              <p className="item-price">{formattedPrice}</p>
              <p className={`item-quantity ${quantityClass}`}>
                {item.quantity !== undefined ? `${item.quantity} left` : 'Quantity not available'}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};


export default Listing;