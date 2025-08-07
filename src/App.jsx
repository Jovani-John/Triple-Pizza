import { Route, Routes } from "react-router-dom";
import Hero from "./components/Hero";
import PopularDishes from "./components/PopularDishes";
import Footer from "./components/Footer";
import Menu from "./components/Menu";
import Contactus from "./components/Contactus";
import About from "./components/About";

const Home = () => (
  <>
    <Hero />
    <PopularDishes />
    <Footer />
  </>
);

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Menu" element={<Menu />} />
        <Route path="/Contact-us" element={<Contactus />} />
        <Route path="/About" element={<About />} />
      </Routes>
    </div>
  );
};

export default App;
