
// Import the React tools needed for shared movie data.
import { createContext, useContext, useState, useEffect } from 'react'

// Create a shared context for the movie collection.
const MovieContext = createContext()

// MovieProvider makes movie data available to all application pages.
export function MovieProvider({ children }) {

    // Load previously saved movies from localStorage.
    const [movies, setMovies] = useState(() => {
        return JSON.parse(localStorage.getItem('movies')) || []
    })

    // Save the movie collection whenever it changes.
    useEffect(() => {
        localStorage.setItem('movies', JSON.stringify(movies))
    }, [movies])

    // Add a new movie to the collection.
    function addMovie(movie) {
        setMovies(previousMovies => [...previousMovies, movie])
    }

    // Mark a movie as watched by updating its status.
    function markAsWatched(movieId) {
        setMovies(previousMovies =>
            previousMovies.map(movie =>
                movie.id === movieId
                    ? { ...movie, watched: true }
                    : movie
            )
        )
    }


    // Update the rating or review of an existing movie.
    function updateMovie(movieId, updates) {
        setMovies(previousMovies =>
            previousMovies.map(movie =>
                movie.id === movieId
                    ? { ...movie, ...updates }
                    : movie
            )
        )
    }


    // Share the movie collection and its functions with all pages.
    return (
        // Share the movie collection and all movie management functions.
        <MovieContext.Provider value={{ movies, addMovie, markAsWatched, updateMovie }}>
            {children}
        </MovieContext.Provider>
    )
}

// Custom hook for accessing the shared movie data.
export function useMovies() {
    return useContext(MovieContext)
}
