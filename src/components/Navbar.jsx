function Navbar() {
  return (
    <nav
      style={{
        background: "#0f172a",
        color: "white",
        padding: "18px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "sticky",
        top: 0,
      }}
    >
      <h2 style={{ margin: 0 }}>🏨 Hotel Booking</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <span style={{ cursor: "pointer" }}>Home</span>
        <span style={{ cursor: "pointer" }}>Hotels</span>
      </div>
    </nav>
  );
}

export default Navbar;