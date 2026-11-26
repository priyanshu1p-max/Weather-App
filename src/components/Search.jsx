
import { Search as SearchIcon, MapPin } from "lucide-react";
import styles from "./Search.module.css";

function Search({ city, setCity, getWeather, loading, onLocate }) {
  return (
    <div className={styles.searchContainer}>

      <form className={styles.search} onSubmit={getWeather}>
        <SearchIcon size={20} />

        <input
          type="text"
          placeholder="Search city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Loading..." : "Search"}
        </button>
      </form>

      <button
        className={styles.locationButton}
        onClick={onLocate}
        disabled={loading}
        type="button"
      >
        <MapPin size={18} />
        My Location
      </button>

    </div>
  );
}

export default Search;
