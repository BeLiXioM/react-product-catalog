import { useState, useEffect } from 'react'
import type {Product} from "./types"
import {fetchProducts} from "./api/productApi.ts"
import './App.css'
import { ProductCard } from './components/ProductCard.tsx'

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function loadProducts() {
      setError("");
      setIsLoading(true);
      try{
      const res = await fetchProducts(query, controller.signal); 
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

  const timer = setTimeout(() => {
    loadProducts()
  }, 500);

  return () => {
    clearTimeout(timer);
    controller.abort();
  };
}, [query]);

  return (
    <main className="catalog">
     <h1>Каталог товаров</h1>
     <input className='search-input' type="text" placeholder="Поиск товаров..." value={query} onChange={event => setQuery(event.currentTarget.value)}/>
     {isLoading  && <p>Загрузка товаров...</p>}
     {error && <p>{error}</p>}
     {!isLoading && !error && products.length === 0 && <p>Товары не найдены</p>}
     {!error && !isLoading && products.length > 0 && <ul className="product-list">
      {products.map((product) => (
        <ProductCard 
        key={product.id}
        product={product}  
         />
      ))
        
      }
     </ul>}
    
    </main>
  )
}

export default App
