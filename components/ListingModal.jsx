import { useEffect } from "react";

export default function ListingModal({ listing, onClose }) {
  useEffect(() => {
    if (listing) document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = "auto"; };
  }, [listing]);

  if (!listing) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white p-4 rounded-lg max-w-xl w-full overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="float-right text-gray-500 hover:text-gray-800 font-bold"
          onClick={onClose}
        >
          X
        </button>
        <h2 className="text-xl font-bold mt-2">{listing.title}</h2>
        <p className="text-gray-600">{listing.location}</p>
        <p className="font-semibold">{listing.price}</p>
        <p>{listing.rating} ★</p>
        <p className="mt-2">{listing.description}</p>
        <div className="grid grid-cols-2 gap-2 mt-2">
          {listing.images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`${listing.title} ${i}`}
              className="w-full h-32 object-cover rounded"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
