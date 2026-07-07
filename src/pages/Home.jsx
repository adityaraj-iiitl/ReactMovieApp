import MovieCard from "../components/MovieCard";
import { useState , useEffect } from "react"
import "../css/Home.css"
import { getPopularShows, searchShows } from "../services/api";
function Home()
{
    const [searchQuery,setsearchQuery]= useState("");
    const [movies,setMovies] = useState([]);
    const [error,setError]= useState(null);
    const [loading,setLoading]= useState(true);

    useEffect(() => {
        const loadPopular = async () => {
            try {
                const popular = await getPopularShows();
                setMovies(popular ?? []);
            } catch (err) {
                console.error(err);
                setError("Failed to load shows. Check network or API key.");
                setMovies([]);
            } finally {
                setLoading(false);
            }
        };
        loadPopular();
    }, []);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!searchQuery) {
            // reload popular
            setLoading(true);
            const popular = await getPopularShows();
            setMovies(popular ?? []);
            setLoading(false);
            setsearchQuery("");
            return;
        }
        setLoading(true);
        try {
            const results = await searchShows(searchQuery);
            setMovies(results ?? []);
        } catch (err) {
            console.error('Search error', err);
            setError('Search failed');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="home">
                <p>Loading movies...</p>
            </div>
        )
    }

    if (error) {
        return (
            <div className="home">
                <p className="error">{error}</p>
            </div>
        )
    }

    return(
        <div className="home">
            <form onSubmit={handleSearch} className="search-form">
                <input type="text"
                      placeholder="search for movies"
                      className="search-input"
                      value={searchQuery}
                      onChange={(e) => setsearchQuery(e.target.value)}
                />
                <button type="submit" className="search-button">Search</button>
            </form>
            <div className="movies-grid">
                {
                    Array.isArray(movies)
                        ? movies.map((movie) => (
                            <MovieCard movie={movie} key={movie.id} />
                        ))
                        : null
                }
            </div>
        </div>
    )
}

export default Home;
