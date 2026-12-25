import { useState, useEffect} from 'react'
import type {Product} from "./types"
import {fetchProducts} from "./api/productApi.ts"
import './App.css'
import { ProductCard } from './components/ProductCard.tsx'
import type { Category } from './types'
import { fetchCategories } from './api/productApi.ts'

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoriesError, setCategoriesError] = useState("");
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    const controller = new AbortController();
    async function loadProducts() {
      setError("");
      setIsLoading(true);
      try{
      const res = await fetchProducts(query, selectedCategory, controller.signal); 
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
}, [query, selectedCategory]);

useEffect(() => {
  const controllerCat = new AbortController();
  
  async function loadCategories(){
    try{
      const res = await fetchCategories(controllerCat.signal);
      if(!controllerCat.signal.aborted){
        setCategories(res);
      }
    }
    catch{
      if (!controllerCat.signal.aborted) {
        setCategoriesError("Не удалось загрузить категории");
      }
    }
     finally{
        if (!controllerCat.signal.aborted) {
        setIsCategoriesLoading(false);
      }
    }
  }

  loadCategories();
  return () => {
    controllerCat.abort()
  }
  
}, [])

  return (
    <main className="catalog">
     <h1>Каталог товаров</h1>
     <div className="catalog-filters">
     <input className='search-input' type="text" placeholder="Поиск товаров..." value={query} onChange={event => setQuery(event.currentTarget.value)}/>
     {isCategoriesLoading && <p>Загрузка категорий...</p>}
     {categoriesError && <p>{categoriesError}</p>}
     <select className="category-select" disabled={isCategoriesLoading} value={selectedCategory} onChange={event => setSelectedCategory(event.currentTarget.value)}>
      <option value="all">Все</option>
      {categories.map(category => (
        <option key={category.slug} value={category.slug}>
          {category.name}
        </option>
      ))}
     </select>
     </div>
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
