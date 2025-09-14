import { Outlet } from "react-router-dom";
import Footer from "../../Includes/Footer";
import Header from "../../Includes/Header";

function Layout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}

export default Layout;
