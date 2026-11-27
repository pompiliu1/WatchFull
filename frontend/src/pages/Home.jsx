
// Import Link to navigate between pages without reloading the application.
import { Link } from 'react-router-dom'

// Home is the main landing page of WatchFull.
function Home() {
    return (
        <main className="home-page">

            {/* Main introduction section of the application. */}
            <section className="hero-section">

                {/* Main heading that introduces WatchFull. */}
                <h1>Welcome to WatchFull</h1>

                {/* Explain what users can do with the application. */}
                <p>
                    Keep track of your favorite movies, organize your watchlist,
                    and never forget what you want to watch.
                </p>

                {/* Navigation buttons that lead to the main application features. */}
                <div className="hero-buttons">

                    {/* Open the page containing the movie collection. */}
                    <Link to="/movies" className="primary-button">
                        Explore Movies
                    </Link>

                    {/* Open the page containing the movie submission form. */}
                    <Link to="/add-movie" className="secondary-button">
                        Add a Movie
                    </Link>

                </div>
            </section>
        </main>
    )
}

// Export Home so that App.jsx can display this page.
export default Home
