
import { useState } from 'react'
import { useMovies } from '../context/MovieContext'

// AddMovie allows users to add new movies to their collection.
function AddMovie() {

    // Get the addMovie function from the shared movie context.
    const { addMovie } = useMovies()

    // Store the confirmation message displayed after adding a movie.
    const [successMessage, setSuccessMessage] = useState('')

    // Handle the form submission.
    function handleSubmit(event) {

        // Prevent the browser from refreshing the page.
        event.preventDefault()

        // Get the submitted form values.
        const formData = new FormData(event.target)

        const title = formData.get('movie-title').trim()
        const year = Number(formData.get('movie-year'))
        const genre = formData.get('movie-genre').trim()

        // Create a movie object with its initial information.
        const newMovie = {
            id: Date.now(),
            title: title,
            year: year,
            genre: genre,
            watched: false,
            rating: null,
            review: '',
            dateAdded: new Date().toISOString()
        }

        // Add the new movie to the shared collection.
        addMovie(newMovie)

        // Display a confirmation message.
        setSuccessMessage('Movie added successfully!')

        // Clear the message after two seconds.
        setTimeout(() => {
            setSuccessMessage('')
        }, 2000)

        // Reset the form fields.
        event.target.reset()
    }

    return (
        <main className="add-movie-page">

            {/* Page heading introduces the form. */}
            <h1>Add a New Movie</h1>

            <p>Add a movie to your personal collection.</p>

            {/* Submit the movie information to the handleSubmit function. */}
            <form id="add-movie-form" onSubmit={handleSubmit}>

                <label htmlFor="movie-title">Movie Title:</label>
                <input
                    type="text"
                    id="movie-title"
                    name="movie-title"
                    required
                />

                <label htmlFor="movie-year">Release Year:</label>
                <input
                    type="number"
                    id="movie-year"
                    name="movie-year"
                    min="1888"
                    max="2026"
                    required
                />

                <label htmlFor="movie-genre">Genre:</label>
                <input
                    type="text"
                    id="movie-genre"
                    name="movie-genre"
                    required
                />

                <button type="submit">Add Movie</button>

            </form>

            {/* Display the confirmation message after a successful submission. */}
            <p id="success-message" aria-live="polite">
                {successMessage}
            </p>

        </main>
    )
}

// Export the page so App.jsx can display it.
export default AddMovie
