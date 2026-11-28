
// Import Express to create the backend server.
import express from 'express'

// Import CORS to allow requests from the React frontend.
import cors from 'cors'

// Import the movie routes.
import movieRoutes from './routes/movieRoutes.js'

// Import the database connection function.
import { connectToDatabase } from './config/database.js'

// Import dotenv to load environment variables.
import dotenv from 'dotenv'
dotenv.config()

// Create the Express application.
const app = express()

// Define the port used by the backend.
const PORT = process.env.PORT || 5000

// Allow the React frontend to communicate with the backend.
app.use(cors({
    origin: 'http://localhost:5173'
}))

// Allow the server to receive JSON data.
app.use(express.json())

// Register the movie routes.
app.use('/api/movies', movieRoutes)

// Create a simple route to check whether the server is running.
app.get('/', (req, res) => {
    res.send('WatchFull API is running.')
})

// Connect to the database before starting the server.
async function startServer() {
    try {
        await connectToDatabase()

        app.listen(PORT, () => {
            console.log(`WatchFull backend running on http://localhost:${PORT}`)
        })
    } catch (error) {
        console.error('Could not start WatchFull backend:', error.message)
    }
}

// Start the backend.
startServer()
