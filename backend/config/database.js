
// Import the SQL Server driver.
import sql from 'mssql'

// Import dotenv to read the database credentials from the .env file.
import dotenv from 'dotenv'

// Load environment variables.
dotenv.config()

// Configure the connection to the WatchFull SQL Server database.
const dbConfig = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER,
    database: process.env.DB_NAME,

    // Configure the encrypted connection and trust the local development certificate.
    options: {
        encrypt: true,
        trustServerCertificate: true
    }
}

// Store the connection pool so we can reuse the same database connection.
let pool = null

// Connect to SQL Server and return the connection pool.
export async function connectToDatabase() {
    try {
        // Reuse the existing connection if one is already established.
        if (pool) {
            return pool
        }

        // Establish a connection to SQL Server.
        pool = await sql.connect(dbConfig)

        console.log('Connected to WatchFullDB successfully!')

        return pool

    } catch (error) {
        // Display connection errors in the backend terminal.
        console.error('Database connection failed:', error.message)

        throw error
    }
}

// Export the SQL driver for use in database queries.
export { sql }
