
// Import React tools.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Import the router for page navigation.
import { BrowserRouter } from 'react-router-dom'

// Import global styles.
import './index.css'

// Import the main application component.
import App from './App.jsx'

// Import the provider that shares movie data across all pages.
import { MovieProvider } from './context/MovieContext.jsx'

// Render the application inside the root HTML element.
createRoot(document.getElementById('root')).render(
    <StrictMode>
        {/* Make movie data available throughout the application. */}
        <MovieProvider>
            <BrowserRouter>
                <App />
            </BrowserRouter>
        </MovieProvider>
    </StrictMode>,
)
