import { Route, Routes } from "react-router-dom";
import CatalogPage from "./pages/CatalogPage";
import ProductPage from "./pages/ProductPage";

function App(){
  return(
    <Routes>
    <Route path="/" element={<CatalogPage />} />
    <Route path="/products/:id" element={<ProductPage />} />
    </Routes>
  );
}

export default App;