
// Import Routes and Route to define the pages of our application.
import { Routes, Route } from 'react-router-dom'

// Import the navigation bar that will be displayed on every page.
import Navbar from './components/Navbar'

// Import the four main pages of WatchFull.
import Home from './pages/Home'
import Movies from './pages/Movies'
import AddMovie from './pages/AddMovie'
import Watched from './pages/Watched'

// App is the main component that organizes the entire application.
function App() {
    return (
        <>
            {/* Display the navigation bar above all pages. */}
            <Navbar />

            {/* Routes determines which page is displayed based on the URL. */}
            <Routes>

                {/* Display the Home page when the user visits the main address. */}
                <Route path="/" element={<Home />} />

                {/* Display all movies when the user visits /movies. */}
                <Route path="/movies" element={<Movies />} />

                {/* Display the movie form when the user visits /add-movie. */}
                <Route path="/add-movie" element={<AddMovie />} />

                {/* Display watched movies when the user visits /watched. */}
                <Route path="/watched" element={<Watched />} />

            </Routes>
        </>
    )
}

// Export App so that main.jsx can render it.
export default App
