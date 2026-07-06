function HotelCard({ hotel }) {
  return (
    <div
      style={{
        width: "300px",
        background: "white",
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
      }}
    >
      <img
        src={hotel.thumbnail}
        alt={hotel.name}
        style={{
          width: "100%",
          height: "200px",
          objectFit: "cover",
        }}
      />

      <div style={{ padding: "15px" }}>
        <h2>{hotel.name}</h2>

        <p>📍 {hotel.location}</p>

        <p>⭐ {hotel.rating}</p>

        <h3 style={{ color: "green" }}>₹ {hotel.price}</h3>
      </div>
    </div>
  );
}

export default HotelCard;