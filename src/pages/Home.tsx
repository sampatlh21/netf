import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import MovieCard from '../components/MovieCard';
import Loader from '../components/Loader';
import { searchMovies } from '../services/omdbService';
import type { Movie } from '../types';

const Home = () => {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('batman');

    // Custom debouncing inside useEffect
    useEffect(() => {
        const fetchMovies = async () => {
            if (!searchTerm) {
                setMovies([]);
                return;
            }
            setLoading(true);
            setError('');
            try {
                const results = await searchMovies(searchTerm);
                if (results) {
                    setMovies(results);
                } else {
                    setMovies([]); // Handle no results from API correctly
                }
            } catch (err) {
                console.error(err);
                setError('Failed to fetch movies. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        const timeoutId = setTimeout(() => {
            fetchMovies();
        }, 500);

        return () => clearTimeout(timeoutId);
    }, [searchTerm]);

    return (
        <>
            <Navbar />
            <div className="w-full h-full min-h-screen bg-[#141414] text-white">
                {/* Simple Hero Section Spacer */}
                <div className="w-full h-[300px] md:h-[400px] bg-gradient-to-r from-black via-transparent to-black relative">
                    <img
                        className="w-full h-full object-cover opacity-50 absolute mix-blend-overlay"
                        src="https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bcae-07a3f8dc141a/f6d7434e-d6de-4185-a6d4-c77a2d08648f/US-en-20221107-popsignuptwoweeks-perspective_alpha_website_medium.jpg"
                        alt="Hero"
                    />
                    <div className="absolute top-[40%] p-4 md:p-8 w-full flex flex-col items-center">
                        <h1 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-lg">Unlimited movies, TV shows, and more</h1>
                        <div className="w-full max-w-[600px] relative">
                            <input
                                type="text"
                                placeholder="Search for movies..."
                                className="w-full p-4 pl-6 text-black rounded shadow-lg focus:outline-none text-lg"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                <div className="px-4 md:px-8 pb-10">
                    <h2 className="text-white font-bold md:text-xl p-4">Results for "{searchTerm}"</h2>

                    {loading && <Loader />}

                    {error && !loading && (
                        <div className="flex justify-center p-10">
                            <p className="text-red-500 text-lg">{error}</p>
                        </div>
                    )}

                    {!loading && !error && movies.length === 0 && searchTerm && (
                        <div className="flex justify-center p-10">
                            <p className="text-gray-400 text-lg">No movies found. Try searching for something else.</p>
                        </div>
                    )}

                    {!loading && movies.length > 0 && (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                            {movies.map((movie) => (
                                <MovieCard key={movie.imdbID} movie={movie} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};
export default Home;
