
// Import the shared movie collection.
import { useMovies } from '../context/MovieContext'

// Watched displays only movies marked as watched.
function Watched() {

    // Get all movies and the loading status from the shared context.
    const { movies, loading } = useMovies()

    // Keep only movies that have been marked as watched.
    const watchedMovies = movies.filter(movie => movie.watched === true)

    // Display a loading message while movies are retrieved.
    if (loading) {
        return <main className="watched-page"><p>Loading movies...</p></main>
    }

    return (
        <main className="watched-page">

            {/* Page heading identifies this section. */}
            <h1>Watched Movies</h1>

            {/* Display a message if no movies have been watched. */}
            {watchedMovies.length === 0 ? (
                <p>No watched movies yet.</p>
            ) : (

                /* Display each watched movie in its own card. */
                <div id="watched-movie-list">
                    {watchedMovies.map(movie => (
                        <div className="movie-card" key={movie.id}>

                            {/* Display the movie information. */}
                            <h4>{movie.title}</h4>
                            <p>Release Year: {movie.year}</p>
                            <p>Genre: {movie.genre}</p>
                            <p>Status: Watched</p>

                        </div>
                    ))}
                </div>
            )}

        </main>
    )
}

// Export Watched so App.jsx can display this page.
export default Watched
