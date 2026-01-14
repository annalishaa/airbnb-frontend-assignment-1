export default function ListingCard({ listing, onClick }) {
  return (
    <div
      className="border rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition"
      onClick={onClick}
    >
      <img
        src={listing.images[0]}
        alt={listing.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-2">
        <h3 className="font-bold">{listing.title}</h3>
        <p>{listing.price}</p>
        <p>{listing.rating} ★</p>
        <p>{listing.location}</p>
      </div>
    </div>
  );
}
