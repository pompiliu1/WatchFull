

import { Link } from "react-router-dom";

// Navbar is a reusable React component that displays the application's navigation bar.
function Navbar() {
    return (
        <nav className="navbar">
            {/* Link allows navigation between pages without reloading the entire application. */}
            <Link to="/" className="logo">
                WatchFull
            </Link>

            {/* Navigation links provide access to the four main application pages. */}
            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/movies">My Movies</Link>
                <Link to="/add-movie">Add Movie</Link>
                <Link to="/watched">Watched</Link>
            </div>
        </nav>
    );
}

// export default makes this component available for use in other files.
export default Navbar;

