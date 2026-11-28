
// Import the React tools needed for shared movie data.
import { createContext, useContext, useState, useEffect } from 'react'

// Import the functions used to communicate with the backend API.
import {
    getMovies,
    addMovie as addMovieAPI,
    updateMovie as updateMovieAPI
} from '../services/movieService.js'

// Create a shared context for the movie collection.
const MovieContext = createContext()

// MovieProvider makes movie data available to all application pages.
export function MovieProvider({ children }) {

    // Store the movies retrieved from the SQL Server database.
    const [movies, setMovies] = useState([])

    // Track whether the initial movie request is still loading.
    const [loading, setLoading] = useState(true)

    // Store any errors received while communicating with the backend.
    const [error, setError] = useState('')

    // Retrieve all movies when the application starts.
    useEffect(() => {
        async function loadMovies() {
            try {
                const savedMovies = await getMovies()
                setMovies(savedMovies)
            } catch (error) {
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }

        loadMovies()
    }, [])

    // Add a new movie to the SQL Server database.
    async function addMovie(movie) {
        try {
            const savedMovie = await addMovieAPI(movie)

            // Add the movie returned by the backend to the local state.
            setMovies(previousMovies => [...previousMovies, savedMovie])

            return savedMovie
        } catch (error) {
            setError(error.message)
            throw error
        }
    }

    // Mark a movie as watched in the database.
    async function markAsWatched(movieId) {
        try {
            const updatedMovie = await updateMovieAPI(movieId, {
                watched: true
            })

            // Replace the old movie with the updated version.
            setMovies(previousMovies =>
                previousMovies.map(movie =>
                    movie.id === movieId ? updatedMovie : movie
                )
            )
        } catch (error) {
            setError(error.message)
            throw error
        }
    }

    // Update the rating or review of an existing movie.
    async function updateMovie(movieId, updates) {
        try {
            const updatedMovie = await updateMovieAPI(movieId, updates)

            // Update the movie in the shared collection.
            setMovies(previousMovies =>
                previousMovies.map(movie =>
                    movie.id === movieId ? updatedMovie : movie
                )
            )
        } catch (error) {
            setError(error.message)
            throw error
        }
    }

    // Share movie data and management functions with all application pages.
    return (
        <MovieContext.Provider
            value={{
                movies,
                loading,
                error,
                addMovie,
                markAsWatched,
                updateMovie
            }}
        >
            {children}
        </MovieContext.Provider>
    )
}

// Custom hook for accessing the shared movie data.
export function useMovies() {
    return useContext(MovieContext)
}
