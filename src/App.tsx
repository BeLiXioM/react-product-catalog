import { Route, Routes } from "react-router-dom";
import CatalogPage from "./pages/CatalogPage";
import CartPage from "./pages/CartPage";
import ProductPage from "./pages/ProductPage";
import NotFoundPage from "./pages/NotFoundPage";
import { Header } from "./components/Header";

function App(){
  return(
    <>
    <Header/>
    <Routes>
    <Route path="/" element={<CatalogPage />} />
    <Route path="/products/:id" element={<ProductPage />} />
    <Route path="/cart" element={<CartPage />} />
    <Route path="*" element={<NotFoundPage />} />
    </Routes>
    </>
  );
}

export default App;