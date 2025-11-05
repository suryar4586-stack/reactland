import React from "react";
import "./Destination.css";

const destinations = [
  { name: "Bali, Indonesia", img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb" },
  { name: "Paris, France", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34" },
  { name: "Tokyo, Japan", img: "https://th.bing.com/th/id/OSK.HEROp7bAr0rvx_23mErlk3sL90vne7Pp5b2sOV_kuexQ2-k?w=472&h=280&c=13&rs=2&o=6&oif=webp&cb=12&dpr=1.3&pid=SANGAM" },
];

function Destination(){
  return (
    <section id="destination" className="destination">
      <h2>Popular Destinations</h2>
      <div className="dest-grid">
        {destinations.map((place, index) => (
          <div key={index} className="dest-card">
            <img src={place.img} alt={place.name} />
            <h3>{place.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Destination;
