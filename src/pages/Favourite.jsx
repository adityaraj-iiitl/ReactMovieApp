import "../css/Favourities.css";
import { useState, useEffect } from "react";
import { getFavorites } from "../services/favorites";
import MovieCard from "../components/MovieCard";

function Favourite() {
    const [list, setList] = useState([]);

    useEffect(() => {
        const refresh = () => setList(getFavorites());
        refresh();
        window.addEventListener('favoritesChanged', refresh);
        return () => window.removeEventListener('favoritesChanged', refresh);
    }, []);

    if (!list || list.length === 0) {
        return (
            <div className="favorites-empty">
                <h2>Favourite Shows</h2>
                <p>No favourite shows right now</p>
            </div>
        );
    }

    return (
        <div className="favorites-list">
            <h2>Favourite Shows</h2>
            <div className="movies-grid">
                {list.map((show) => (
                    <MovieCard movie={show} key={show.id} />
                ))}
            </div>
        </div>
    );
}

export default Favourite;