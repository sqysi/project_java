import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="bg-dark text-white p-3 vh-100" style={{ width: "220px" }}>
      <h4>Admin Panel</h4>
      <hr />
      <ul className="nav flex-column">
        <li className="nav-item"><Link className="nav-link text-white" to="/">Dashboard</Link></li>
        <li className="nav-item"><Link className="nav-link text-white" to="/products">Products</Link></li>
        <li className="nav-item"><Link className="nav-link text-white" to="/users">Users</Link></li>
      </ul>
    </div>
  );
}
