
// Import React state and the shared movie collection.
import { useState } from 'react'
import { useMovies } from '../context/MovieContext'

// Movies displays the collection and allows users to rate movies.
function Movies() {

    // Get movies, loading status and update functions from the context.
    const { movies, loading, markAsWatched, updateMovie } = useMovies()

    // Store the selected sorting option.
    const [sortBy, setSortBy] = useState('default')

    // Store the rating and review entered for each movie.
    const [ratings, setRatings] = useState({})
    const [reviews, setReviews] = useState({})

    // Store an error message if an update fails.
    const [errorMessage, setErrorMessage] = useState('')

    // Create a separate sorted copy of the movie collection.
    const sortedMovies = [...movies].sort((a, b) => {

        // Sort movies by rating, from highest to lowest.
        if (sortBy === 'rating') {
            return (b.rating || 0) - (a.rating || 0)
        }

        // Sort movies by date added, from newest to oldest.
        if (sortBy === 'date') {
            return new Date(b.dateAdded) - new Date(a.dateAdded)
        }

        // Keep the original order when no sorting option is selected.
        return 0
    })

    // Send a request to mark a movie as watched.
    async function handleMarkAsWatched(movieId) {
        try {
            await markAsWatched(movieId)
            setErrorMessage('')
        } catch (error) {
            setErrorMessage('Could not update the movie status.')
        }
    }

    // Save the selected rating and review through the backend API.
    async function handleSaveReview(movie) {
        try {
            await updateMovie(movie.id, {
                rating: ratings[movie.id]
                    ? Number(ratings[movie.id])
                    : movie.rating,
                review: reviews[movie.id] ?? movie.review ?? ''
            })

            setErrorMessage('')
        } catch (error) {
            setErrorMessage('Could not save the rating and review.')
        }
    }

    // Display a loading message while movies are retrieved.
    if (loading) {
        return <main className="movies-page"><p>Loading movies...</p></main>
    }

    return (
        <main className="movies-page">

            {/* Page heading identifies the collection. */}
            <h1>My Movies</h1>

            {/* Display an error if an update fails. */}
            {errorMessage && (
                <p role="alert">{errorMessage}</p>
            )}

            {/* Allow users to choose how movies are sorted. */}
            <label htmlFor="sort-movies">Sort movies by:</label>

            <select
                id="sort-movies"
                value={sortBy}
                onChange={event => setSortBy(event.target.value)}
            >
                <option value="default">Default</option>
                <option value="rating">Highest Rating</option>
                <option value="date">Newest First</option>
            </select>

            {/* Display a message if the collection is empty. */}
            {movies.length === 0 ? (
                <p>No movies added yet.</p>
            ) : (

                /* Display all saved movies as individual cards. */
                <div id="movie-list">

                    {sortedMovies.map(movie => (
                        <div className="movie-card" key={movie.id}>

                            {/* Display the movie information. */}
                            <h4>{movie.title}</h4>
                            <p>Release Year: {movie.year}</p>
                            <p>Genre: {movie.genre}</p>

                            {/* Allow users to mark a movie as watched. */}
                            {!movie.watched ? (
                                <button onClick={() => handleMarkAsWatched(movie.id)}>
                                    Mark as Watched
                                </button>
                            ) : (
                                <p>Status: Watched</p>
                            )}

                            {/* Display the current rating if one exists. */}
                            {movie.rating !== null && (
                                <p>Rating: {movie.rating}/5</p>
                            )}

                            {/* Display the saved review if one exists. */}
                            {movie.review && (
                                <p>Review: {movie.review}</p>
                            )}

                            {/* Allow users to select a rating from 1 to 5. */}
                            <label htmlFor={`rating-${movie.id}`}>
                                Your Rating (1-5):
                            </label>

                            <select
                                id={`rating-${movie.id}`}
                                value={ratings[movie.id] ?? movie.rating ?? ''}
                                onChange={event =>
                                    setRatings({
                                        ...ratings,
                                        [movie.id]: event.target.value
                                    })
                                }
                            >
                                <option value="">Select a rating</option>
                                <option value="1">1 - Poor</option>
                                <option value="2">2 - Fair</option>
                                <option value="3">3 - Good</option>
                                <option value="4">4 - Very Good</option>
                                <option value="5">5 - Excellent</option>
                            </select>

                            {/* Allow users to write a short review. */}
                            <label htmlFor={`review-${movie.id}`}>
                                Your Review:
                            </label>

                            <textarea
                                id={`review-${movie.id}`}
                                value={reviews[movie.id] ?? movie.review ?? ''}
                                onChange={event =>
                                    setReviews({
                                        ...reviews,
                                        [movie.id]: event.target.value
                                    })
                                }
                                placeholder="Write a short review..."
                            />

                            {/* Save the rating and review to the database. */}
                            <button onClick={() => handleSaveReview(movie)}>
                                Save Rating & Review
                            </button>

                        </div>
                    ))}
                </div>
            )}

        </main>
    )
}

// Export Movies so App.jsx can display this page.
export default Movies
