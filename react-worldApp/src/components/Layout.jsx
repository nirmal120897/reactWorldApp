import { Outlet } from "react-router-dom";
import { Header } from "./Navbar/header";
import { Footer } from "./Footer/footer";

export const Layout = () => {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
};
