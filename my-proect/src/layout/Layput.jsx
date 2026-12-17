import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

export default function Layput() {
  const { pathname } = useLocation();

  // при переходе на другую страницу поднимаемся наверх
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-[1630px] px-5 md:px-10">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}