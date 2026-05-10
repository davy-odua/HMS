import Navbar from "../components/Navbar.jsx"
import { Link } from "react-router-dom"
import AdminLog from "../components/admin/Adminlog.jsx"
import DoctorLog from "../components/doctor/DoctorLog.jsx"
import PatientReg from "../components/patient/PatientReg.jsx"

function Home(){
    return(
        <>
        {/* Main Content */}
        <div className="main-content">
            {/* Welcome Section */}
            <div className="welcome-section">Welcome</div>
            {/* Information section */}
            <div className="info-section">
            <ul className="nav-links" id="navlinks">
                <li><Link to='/' element ={<Home />}>Patient</Link></li>
                <li><Link to='/doctor' element ={<DoctorLog />}>Doctor</Link></li>
                <li><Link to='/admin' element ={<AdminLog />}>Admin</Link></li>
            </ul>
            {/* Registration form */}
            <form>
                <input type="text" placeholder="First Name*" />
                <input type="text" placeholder="Last Name*" />
                <input type="email" placeholder="Your Email*" />
                <input type="text" placeholder="You Phone*" />
                <input type="password" placeholder="Password*" />
                <input type="password" placeholder="Confirm Password*" />

                <div className="gender">
                    <ul>
                        <li><span>o </span><a>Male</a></li>
                        <li><span>o </span><a>Female</a></li>
                    </ul>
                </div>
                <a href="#" className="account-availability">Already have an account?</a>
                <button>Register</button>

            </form>
            </div>   
        </div>
        </>
    )
}

export default Home