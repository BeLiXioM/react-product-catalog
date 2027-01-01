import '../App.css'
import { ProductCard } from '../components/ProductCard.tsx'
import type { SortOrder} from "../types";
import { Pagination } from "../components/Pagination.tsx";
import { useSearchParams } from "react-router-dom";
import { useCategories } from "../hooks/useCategories";
import { SORT_ORDERS } from '../types';
import { useProducts } from '../hooks/useProducts.ts';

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
  const {categories, categoriesError, isCategoriesLoading} = useCategories();
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const selectedCategory = searchParams.get("category") ?? "all";
  const sortOrder = parseSortOrder(searchParams.get("sort"));
  const page = parsePage(searchParams.get("page"));
  
  const skip = (page - 1) * PAGE_SIZE;
  const { products, isLoading, error, total } = useProducts(
    query,
    selectedCategory,
    sortOrder,
    PAGE_SIZE,
    skip
  );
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
