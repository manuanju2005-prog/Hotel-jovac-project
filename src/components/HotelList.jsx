import { useEffect, useState } from "react";
import axios from "axios";
import HotelCard from "./HotelCard";

function HotelList() {
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    axios
      .get("https://demohotelsapi.pythonanywhere.com/hotels/")
      .then((response) => {
        setHotels(response.data.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
  <div
    style={{
      maxWidth: "1200px",
      margin: "30px auto",
      padding: "20px",
    }}
  >
    <h1
      style={{
        textAlign: "center",
        marginBottom: "30px",
      }}
    >
      Explore Hotels
    </h1>

    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "20px",
      }}
    >
      {hotels.map((hotel) => (
        <HotelCard key={hotel.id} hotel={hotel} />
      ))}
    </div>
  </div>
);
    
}

export default HotelList;