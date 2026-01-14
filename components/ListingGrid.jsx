import { useState } from "react";
import ListingCard from "./ListingCard";
import ListingModal from "./ListingModal";
import { listings } from "../data/listings";

export default function ListingGrid() {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
        {listings.map((listing) => (
          <ListingCard
            key={listing.id}
            listing={listing}
            onClick={() => setSelected(listing)}
          />
        ))}
      </div>

      <ListingModal
        listing={selected}
        onClose={() => setSelected(null)}
      />
    </>
  );
}
