import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Rooms from "./components/Rooms";
import Restaurant from "./components/Restaurant";
import Gallary from "./components/Gallary";
import Footer from "./components/Footer";
import Menu from "./components/Menu";
import Contact from "./components/Contact";
import Reviews from "./components/Reviews";


function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Rooms />
              <Restaurant />
              <Gallary />
              <Contact />
              <Reviews />
            </>
          }
        />
        <Route path="/menu" element={<Menu />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
