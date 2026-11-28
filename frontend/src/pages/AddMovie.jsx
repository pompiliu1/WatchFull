
// Import React state management.
import { useState } from 'react'

// Import the shared movie management functions.
import { useMovies } from '../context/MovieContext'

// AddMovie allows users to add new movies to their collection.
function AddMovie() {

    // Get the addMovie function from the shared movie context.
    const { addMovie } = useMovies()

    // Store success and error messages displayed to the user.
    const [successMessage, setSuccessMessage] = useState('')
    const [errorMessage, setErrorMessage] = useState('')

    // Handle the form submission asynchronously.
    async function handleSubmit(event) {

        // Prevent the browser from refreshing the page.
        event.preventDefault()

        // Get the submitted form values.
        const formData = new FormData(event.target)

        const title = formData.get('movie-title').trim()
        const year = Number(formData.get('movie-year'))
        const genre = formData.get('movie-genre').trim()

        // Create a movie object to send to the backend.
        // SQL Server generates the ID, watched status and date automatically.
        const newMovie = {
            title,
            year,
            genre
        }

        try {
            // Wait until the backend saves the movie in SQL Server.
            await addMovie(newMovie)

            // Display a confirmation message after successful saving.
            setSuccessMessage('Movie added successfully!')
            setErrorMessage('')

            // Clear the success message after two seconds.
            setTimeout(() => {
                setSuccessMessage('')
            }, 2000)

            // Reset the form fields.
            event.target.reset()

        } catch (error) {
            // Display an error if the backend cannot save the movie.
            setErrorMessage('Could not add the movie. Please try again.')
            setSuccessMessage('')
        }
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

            {/* Display success or error messages after submission. */}
            <p id="success-message" aria-live="polite">
                {successMessage}
            </p>

            <p id="error-message" role="alert">
                {errorMessage}
            </p>

        </main>
    )
}

// Export the page so App.jsx can display it.
export default AddMovie
