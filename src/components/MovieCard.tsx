import type { Movie } from '../types';

interface MovieCardProps {
    movie: Movie;
}

const MovieCard = ({ movie }: MovieCardProps) => {
    return (
        <div className="relative w-full aspect-[2/3] cursor-pointer group rounded overflow-hidden">
            <img
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                src={movie.Poster !== 'N/A' ? movie.Poster : 'https://placehold.co/400x600?text=No+Image'}
                alt={movie.Title}
            />
            <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 flex flex-col justify-center items-center p-4 transition-opacity duration-300 text-center">
                <h3 className="text-white font-bold text-lg mb-2">{movie.Title}</h3>
                <p className="text-gray-300 text-sm mb-1">{movie.Year}</p>
                <span className="text-xs text-gray-400 border border-gray-500 px-2 py-0.5 rounded uppercase">{movie.Type}</span>
            </div>
        </div>
    );
};
export default MovieCard;
