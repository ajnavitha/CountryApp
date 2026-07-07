import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./components/HomePage";
import AboutPage from "./components/AboutPage";
import CountriesPage from "./components/CountriesPage";
import DetailPage from "./components/DetailPage";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/countries" element={<CountriesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/country/:code" element={<DetailPage />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;