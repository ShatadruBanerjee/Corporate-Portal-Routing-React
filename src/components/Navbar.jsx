import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/employees">Employees</Link>
      <Link to="/departments">Departments</Link>
      <Link to="/profile/101">Profile</Link>
    </nav>
  );
}

export default Navbar;