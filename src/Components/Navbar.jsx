import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex justify-center space-x-10 bg-gray-600 text-white fixed py-5 top-0 left-0 right-0">
      <Link to="/">Cards</Link>
      <Link to="/toggler">Toggler</Link>
      <Link to="/profile-card">Profile Card</Link>
      <Link to="/menu-items">Menu </Link>
    </nav>
  );
}

export default Navbar;
