import { useNavigate } from "react-router-dom";
import "../css/MovieCard.css"
import { useState, useEffect } from "react";
import { isFavorite, toggleFavorite } from "../services/favorites";

function MovieCard({ movie }) {
    const [fav, setFav] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        if (movie && movie.id != null) setFav(isFavorite(movie.id));
    }, [movie]);

    const onToggle = (event) => {
        event.stopPropagation();
        if (!movie) return;
        const newVal = toggleFavorite(movie);
        setFav(newVal);
    };

    const handleCardClick = () => {
        if (movie && movie.id != null) {
            navigate(`/show/${movie.id}`);
        }
    };

    return (
        <div className="movie-card" onClick={handleCardClick} role="button" tabIndex={0}>
            <div className="movie-poster">
                <img src={movie.poster || movie.url} alt={`${movie.title} poster`} />
            </div>
            <div className="movie-overlay">
                <button
                    className="favorite-btn"
                    onClick={onToggle}
                    aria-pressed={fav}
                    title={fav ? 'Remove from favourites' : 'Add to favourites'}
                >
                    {fav ? '💖' : '🤍'}
                </button>
                <h3>{movie.title}</h3>
                <p>{movie.year || movie.release_date}</p>
            </div>
        </div>
    );
}

export default MovieCard;