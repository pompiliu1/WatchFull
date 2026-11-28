
// Import the database connection and SQL tools.
import { connectToDatabase, sql } from '../config/database.js'

// Get all movies stored in the database.
export async function getAllMovies(req, res) {
    try {
        // Connect to the WatchFull database.
        const pool = await connectToDatabase()

        // Execute a query that retrieves all movies.
        const result = await pool.request().query(`
            SELECT
                Id AS id,
                Title AS title,
                ReleaseYear AS year,
                Genre AS genre,
                Watched AS watched,
                Rating AS rating,
                Review AS review,
                DateAdded AS dateAdded
            FROM Movies
            ORDER BY DateAdded DESC
        `)

        // Return the movies as JSON data.
        res.status(200).json(result.recordset)

    } catch (error) {
        // Return an error if retrieving the movies fails.
        console.error('Error retrieving movies:', error.message)

        res.status(500).json({
            message: 'Failed to retrieve movies.'
        })
    }
}


// Add a new movie to the database.
export async function addMovie(req, res) {
    try {
        // Extract the movie information sent by the frontend.
        const { title, year, genre } = req.body

        // Validate the required fields.
        if (!title || !year || !genre) {
            return res.status(400).json({
                message: 'Title, year and genre are required.'
            })
        }

        // Check whether the release year is within the accepted range.
        const currentYear = new Date().getFullYear()

        if (!Number.isInteger(Number(year)) || year < 1888 || year > currentYear) {
            return res.status(400).json({
                message: 'Invalid release year.'
            })
        }

        // Connect to the WatchFull database.
        const pool = await connectToDatabase()

        // Insert the movie using parameters to prevent SQL injection.
        const result = await pool.request()
            .input('title', sql.NVarChar(150), title.trim())
            .input('year', sql.Int, Number(year))
            .input('genre', sql.NVarChar(50), genre.trim())
            .query(`
                INSERT INTO Movies (Title, ReleaseYear, Genre)
                OUTPUT
                    INSERTED.Id AS id,
                    INSERTED.Title AS title,
                    INSERTED.ReleaseYear AS year,
                    INSERTED.Genre AS genre,
                    INSERTED.Watched AS watched,
                    INSERTED.Rating AS rating,
                    INSERTED.Review AS review,
                    INSERTED.DateAdded AS dateAdded
                VALUES (@title, @year, @genre)
            `)

        // Return the newly created movie.
        res.status(201).json(result.recordset[0])

    } catch (error) {
        // Display the error in the backend terminal.
        console.error('Error adding movie:', error.message)

        res.status(500).json({
            message: 'Failed to add movie.'
        })
    }
}


// Update the watched status, rating or review of a movie.
export async function updateMovie(req, res) {
    try {
        // Get the movie ID from the URL.
        const movieId = Number(req.params.id)

        // Get the fields sent by the frontend.
        const { watched, rating, review } = req.body

        // Validate the movie ID.
        if (!Number.isInteger(movieId) || movieId <= 0) {
            return res.status(400).json({
                message: 'Invalid movie ID.'
            })
        }

        // Validate the rating if one was provided.
        if (
            rating !== undefined &&
            rating !== null &&
            (!Number.isInteger(Number(rating)) || Number(rating) < 1 || Number(rating) > 5)
        ) {
            return res.status(400).json({
                message: 'Rating must be between 1 and 5.'
            })
        }

        // Validate the review length.
        if (review !== undefined && (typeof review !== 'string' || review.length > 500)) {
            return res.status(400).json({
                message: 'Review must contain at most 500 characters.'
            })
        }

        // Build the SQL update using only the fields provided.
        const updates = []
        const request = (await connectToDatabase()).request()

        if (watched !== undefined) {
            if (typeof watched !== 'boolean') {
                return res.status(400).json({
                    message: 'Watched must be true or false.'
                })
            }

            updates.push('Watched = @watched')
            request.input('watched', sql.Bit, watched)
        }

        if (rating !== undefined) {
            updates.push('Rating = @rating')
            request.input('rating', sql.Int, rating === null ? null : Number(rating))
        }

        if (review !== undefined) {
            updates.push('Review = @review')
            request.input('review', sql.NVarChar(500), review)
        }

        // Make sure that at least one field was provided.
        if (updates.length === 0) {
            return res.status(400).json({
                message: 'No movie information provided.'
            })
        }

        // Add the movie ID as a SQL parameter.
        request.input('id', sql.Int, movieId)

        // Update the selected movie in the database.
        const result = await request.query(`
            UPDATE Movies
            SET ${updates.join(', ')}
            WHERE Id = @id;

            SELECT
                Id AS id,
                Title AS title,
                ReleaseYear AS year,
                Genre AS genre,
                Watched AS watched,
                Rating AS rating,
                Review AS review,
                DateAdded AS dateAdded
            FROM Movies
            WHERE Id = @id;
        `)

        // Return an error if the movie does not exist.
        if (result.recordset.length === 0) {
            return res.status(404).json({
                message: 'Movie not found.'
            })
        }

        // Return the updated movie.
        res.status(200).json(result.recordset[0])

    } catch (error) {
        // Display errors in the backend terminal.
        console.error('Error updating movie:', error.message)

        res.status(500).json({
            message: 'Failed to update movie.'
        })
    }
}
