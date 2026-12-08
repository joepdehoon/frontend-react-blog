
import { NavLink } from 'react-router-dom'

function Navbar() {
    return (
        <nav>
            <NavLink
                to="/"
                end
                className={({ isActive }) =>
                    isActive ? 'active' : ''
                }
            >
                Home
            </NavLink>

            <NavLink
                to="/posts"
                className={({ isActive }) =>
                    isActive ? 'active' : ''
                }
            >
                Alle posts
            </NavLink>

            <NavLink
                to="/posts/new"
                className={({ isActive }) =>
                    isActive ? 'active' : ''
                }
            >
                Nieuwe post
            </NavLink>
        </nav>
    )
}

export default Navbar
