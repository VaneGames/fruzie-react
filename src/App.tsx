import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/home/Home";
import { applyColors } from "./theme/applyColors";
import { useEffect } from "react";
import AboutUs from "./pages/about-us/AboutUs";
import ChocolateCoveredFruits from "./pages/chocolate-covered-fruits/ChocolateCoveredFruits";
import WhereToBuy from "./pages/where-to-buy/WhereToBuy";
import ContactUs from "./pages/contact-us/ContactUs";
import NotFound from "./pages/not-found/NotFound";

function App() {
  useEffect(() => {
    applyColors();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route
          path="/chocolate-covered-fruits"
          element={<ChocolateCoveredFruits />}
        />
        <Route path="/where-to-buy" element={<WhereToBuy />} />
        <Route path="/contact-us" element={<ContactUs />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
