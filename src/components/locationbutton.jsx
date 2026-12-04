import { MapPin } from "lucide-react";
import "../App.css";

export const GetUserLocation = () => {
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        resolve({ latitude, longitude });
      },
      (error) => reject(error)
    );
  });
};

export default function Location({ onLocation }) {
  const handleUseLocation = async () => {
    try {
       
      const { latitude, longitude } = await GetUserLocation();

      onLocation({ latitude, longitude });
       
    } catch (error) {
      console.error("Location Error:", error.message);
    }
  };

  return (
    <button className="location-button" onClick={handleUseLocation}>
      
       <span className="desktop-text"><MapPin size={24} color="white" /> My Location</span>
  <span className="mobile-text"><MapPin size={18} color="white" /></span>
    </button>
  );
}