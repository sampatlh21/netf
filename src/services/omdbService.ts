import axios from 'axios';
import type { Movie } from '../types';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com/';

export const searchMovies = async (query: string): Promise<Movie[]> => {
    try {
        const response = await axios.get(`${BASE_URL}?apikey=${API_KEY}&s=${query}`);
        if (response.data.Response === 'True') {
            return response.data.Search;
        }
        return [];
    } catch (error) {
        console.error("Error searching movies:", error);
        throw error;
    }
};
