import { Search, CornerDownLeft } from "lucide-react";
import { useState } from "react";
import "../App.css";

export default function SearchBar({onSearch}) {
  const [city, setCity] = useState("");
   const handleSearch = () => {
    if (city.trim()) {
      onSearch(city.trim());
    }
  };
  

  return (
    <div className="search-container">
      <Search className="search-icon" />

      <input
        type="text"
         value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSearch();
          }
        }}
        placeholder="Search city (e.g., Chennai, London, New York)..."
      />

      <button className="search-button" onClick={handleSearch}>
        <CornerDownLeft size={14} />
        <span>Enter</span>
      </button>
      
    </div>
    
  );
}