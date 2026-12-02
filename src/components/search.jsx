import { Search, CornerDownLeft } from "lucide-react";
import "../App.css";

export default function SearchBar() {
  return (
    <div className="search-container">
      <Search className="search-icon" />

      <input
        type="text"
        placeholder="Search city (e.g., Chennai, London, New York)..."
      />

      <button className="search-button">
        <CornerDownLeft size={14} />
        <span>Enter</span>
      </button>
      
    </div>
    
  );
}