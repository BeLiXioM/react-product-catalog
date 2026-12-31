import { useState, useEffect} from 'react'
import type { Product } from '../types.ts'
import {fetchProducts} from "../api/productApi.ts"
import '../App.css'
import { ProductCard } from '../components/ProductCard.tsx'
import type { Category } from '../types'
import { fetchCategories } from '../api/productApi.ts'
import type { SortOrder } from "../types";
import { Pagination } from "../components/Pagination.tsx";
import { useSearchParams } from "react-router-dom";
import { SORT_ORDERS } from "../types";

const PAGE_SIZE = 12;

function parseSortOrder(value: string | null): SortOrder {
    return SORT_ORDERS.find(order => order === value) ?? "default";
}

function parsePage(value: string | null): number {
    const page = Number(value);
    if (Number.isInteger(page) && page > 0){
      return page;
    }
    return 1;
}

function CatalogPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoriesError, setCategoriesError] = useState("");
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const selectedCategory = searchParams.get("category") ?? "all";
  const sortOrder = parseSortOrder(searchParams.get("sort"));
  const page = parsePage(searchParams.get("page"));
  
  const skip = (page - 1) * PAGE_SIZE;
  const totalPages = Math.ceil(total / PAGE_SIZE);

  function handleQueryChange(value: string){
    const newParams = new URLSearchParams(searchParams);
    newParams.set("q", value);
    newParams.set("page", "1");
    setSearchParams(newParams, { replace: true});
  }

  function handleCategoryChange(value: string){
    const newParams = new URLSearchParams(searchParams);
    newParams.set("category", value);
    newParams.set("page", "1");
    setSearchParams(newParams);
  }

  function handleSortChange(value: SortOrder){
    const newParams = new URLSearchParams(searchParams);
    newParams.set("sort", value);
    newParams.set("page", "1");
    setSearchParams(newParams);
  }

  function handlePageChange(value: number){
    const newParams = new URLSearchParams(searchParams);
    newParams.set("page", String(value));
    setSearchParams(newParams);
  }

  useEffect(() => {
    const controller = new AbortController();
    async function loadProducts() {
      setError("");
      setIsLoading(true);
      try{
      const res = await fetchProducts(query, selectedCategory, sortOrder, PAGE_SIZE, skip, controller.signal); 
      if (!controller.signal.aborted) {
        setProducts(res.products);
        setTotal(res.total);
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
}, [query, selectedCategory, sortOrder, skip]);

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
     <input className='search-input' type="text" placeholder="Поиск товаров..." value={query} onChange={event => handleQueryChange(event.currentTarget.value)} />
     {isCategoriesLoading && <p>Загрузка категорий...</p>}
     {categoriesError && <p>{categoriesError}</p>}
     <select className="category-select" disabled={isCategoriesLoading} value={selectedCategory} onChange={event => handleCategoryChange(event.currentTarget.value)}>
      <option value="all">Все</option>
      {categories.map(category => (
        <option key={category.slug} value={category.slug}>
          {category.name}
        </option>
      ))}
     </select>
     <select
  className="category-select"
  aria-label="Сортировка товаров"
  value={sortOrder}
  onChange={event => handleSortChange(parseSortOrder(event.currentTarget.value))}
>
  <option value="default">По умолчанию</option>
  <option value="price-asc">Сначала дешёвые</option>
  <option value="price-desc">Сначала дорогие</option>
  <option value="title-asc">Название: A–Z</option>
  <option value="title-desc">Название: Z–A</option>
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
    {!isLoading && !error && totalPages > 1 && (
    <Pagination
        page={page}
        totalPages={totalPages}
        isLoading={isLoading}
        onPageChange={handlePageChange}
    />
)}
    </main>
  )
}

export default CatalogPage
