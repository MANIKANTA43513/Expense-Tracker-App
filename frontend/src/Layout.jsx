
import { Link } from "react-router-dom";

export default function Layout({ children }) {
  return (
    <div style={{ padding: "20px" }}>
      <nav style={{
        display: "flex",
        justifyContent: "space-between",
        marginBottom: "20px",
        paddingBottom: "10px",
        borderBottom: "1px solid #ccc"
      }}>
        <div>
          <Link to="/" style={{ marginRight: "15px" }}>Dashboard</Link>
          <Link to="/explorer">Explorer</Link>
        </div>
        <button onClick={() => {
          localStorage.removeItem("token");
          window.location = "/login";
        }}>
          Logout
        </button>
      </nav>
      {children}
    </div>
  );
}
