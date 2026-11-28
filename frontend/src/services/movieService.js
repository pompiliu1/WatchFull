
// Define the base URL of the WatchFull backend API.
const API_URL = 'http://localhost:5000/api/movies'

// Retrieve all movies from the database through the backend.
export async function getMovies() {
    const response = await fetch(API_URL)

    // Check whether the request was successful.
    if (!response.ok) {
        throw new Error('Failed to retrieve movies.')
    }

    return await response.json()
}

// Send a new movie to the backend to be saved in SQL Server.
export async function addMovie(movie) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(movie)
    })

    // Check whether the movie was successfully added.
    if (!response.ok) {
        throw new Error('Failed to add movie.')
    }

    return await response.json()
}

// Update an existing movie in the database.
export async function updateMovie(id, updates) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(updates)
    })

    // Check whether the update was successful.
    if (!response.ok) {
        throw new Error('Failed to update movie.')
    }

    return await response.json()
}
