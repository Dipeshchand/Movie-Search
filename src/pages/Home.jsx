import React, { useState, useEffect } from 'react';
import MovieCard from '../components/MovieCard';
import { searchMovies, getPopularMovies } from "../services/api";
import "../css/Home.css";

const Home = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadPopularMovies = async () => {
            try {
                const popularMovie = await getPopularMovies();
                setMovies(popularMovie);
            } catch (error) {
                setError("Failed to load popular movies");
            } finally {
                setLoading(false);
            }
        };
        loadPopularMovies();
    }, []);

    const handleSearch = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            const searchedMovies = await searchMovies(searchQuery);
            setMovies(searchedMovies);
            setError(null);
        } catch (error) {
            setError("Search failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='home'>
            <form onSubmit={handleSearch} className='search-form'>
                <input
                    type="text"
                    placeholder='Search for Movie'
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type='submit'>Search</button>
            </form>

            {error && <p>{error}</p>}
            {loading ? (
                <p>Loading...</p>
            ) : (
                <div className='movies-grid'>
                    {movies.map(movie => (
                        <MovieCard movie={movie} key={movie.id} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Home;
