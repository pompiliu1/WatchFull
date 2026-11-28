
// Import Express to create the API routes.
import express from 'express'

// Import the controller functions that handle movie operations.
import {
    getAllMovies,
    addMovie,
    updateMovie
} from '../controllers/movieController.js'

// Create a router for movie-related requests.
const router = express.Router()

// GET: Retrieve all movies from the database.
router.get('/', getAllMovies)

// POST: Add a new movie to the database.
router.post('/', addMovie)

// PATCH: Update an existing movie.
router.patch('/:id', updateMovie)

// Export the router so the main server can use it.
export default router
