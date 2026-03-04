import { useState } from "react";
import { data } from './data';
import './App.css';
import HotelCard from "./HotelCard";

function App(){

  const [hotels, setHotels] = useState(data);
  

  const removeHotel = (id) => {
    let newHotel = hotels.filter((hotel) => hotel.id !== id);
    setHotels(newHotel);
  }

  return(
    <div>
      <div className="container">
        <h1>nyc top {hotels.length} HOTELS</h1>
      </div>
      {hotels.map((hotel => (
        <HotelCard
            key={hotel.id}
            hotel={hotel}
            removeHotel={removeHotel}
        />
      )))}
    </div>
  )

}
export default App
