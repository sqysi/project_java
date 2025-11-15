import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout({ children }) {
  return (
<div className="d-flex" style={{ minHeight: "100vh", width: "100%" }}>
  <div className="flex-grow-1">
    <Navbar />
    {children}
    <Footer />
  </div>
</div>
  );
}
