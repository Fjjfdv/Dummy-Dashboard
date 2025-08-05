import { Link } from "react-router-dom";
import './Navigation.css'
const Navigation = () => {
    return (
        <nav className="Navbar">
            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/register">Register</Link>
                <Link to="/login">Login</Link>
            </div>
        </nav>
    )
}
export default Navigation;