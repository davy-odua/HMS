import { Link } from "react-router-dom"

function Navbar(){
    return(
        <>
        {/* Navigation Bar */}
        <div className="nav-container">
            {/* Logo */}
            <Link to="/" className="logo">
                <div className="logo-icon" >G</div>
                <div className="logo-text" >Global</div>
            </Link>
            {/* Navigation Links */}
            <ul className="nav-links" id="navlinks">
                <li><Link to="/">HOME</Link></li>
                <li><Link to="/about">ABOUT US</Link></li>
                <li><Link to="/contact">CONTACT</Link></li>
            </ul>

        </div>
        
        </>
    )
}

export default Navbar