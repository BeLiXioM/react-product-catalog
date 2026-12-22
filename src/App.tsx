import { useState, useEffect } from 'react'
import type {Product} from "./types"
import {fetchProducts} from "./api/productApi.ts"
import './App.css'

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function loadProducts() {
      try{
      const res = await fetchProducts(controller.signal); 
      if (!controller.signal.aborted) {
        setProducts(res);
      }
    } catch {
      if (!controller.signal.aborted) {
        setError("Не удалось загрузить товары");
      }
    } finally {
      if (!controller.signal.aborted) {
        setIsLoading(false);
      }
    }
  }

  loadProducts();

  return () => {
    controller.abort();
  };
}, []);

  return (
    <>
     <h1>Каталог товаров</h1>
     {isLoading  && <p>Загрузка товаров...</p>}
     {error && <p>{error}</p>}
     {!error && !isLoading &&  <ul>
      {products.map((product) => (
        <li key={product.id}>
         {product.title} - {product.price} 
         </li>
      ))
        
      }
     </ul>}
    
    </>
  )
}

export default App
