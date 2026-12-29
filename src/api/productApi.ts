import type { Product } from "../types";
import type { ProductsResponse} from "../types";
import type { Category } from "../types";
import type { SortOrder } from "../types";

export async function fetchProducts(
  query: string,
  category: string,
  sortOrder: SortOrder,
  limit: number,
  skip: number,
  signal?: AbortSignal
): Promise<ProductsResponse> {
  const cleanQuery = query.trim();
  const params = new URLSearchParams();
  params.set("limit", String(limit));
  params.set("skip", String(skip));

  if (cleanQuery !== "") {
    params.set("q", cleanQuery);
  }

  if (cleanQuery !== "" && category !== "all") {
  params.set("limit", "0");
  params.set("skip", "0");
  }

  if (sortOrder !== "default") {
    const [sortBy, order] = sortOrder.split("-");

    if (sortBy && order) {
      params.set("sortBy", sortBy);
      params.set("order", order);
    }
  }

  const url = new URL(
    cleanQuery !== ""
      ? "https://dummyjson.com/products/search"
      : category !== "all"
        ? `https://dummyjson.com/products/category/${category}`
        : "https://dummyjson.com/products"
  );

  url.search = params.toString();

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error("Ошибка запроса");
  }

  const data: ProductsResponse = await response.json();

  if (cleanQuery !== "" && category !== "all") {
    const filteredProducts = data.products.filter(
        product => product.category === category
    );
    const paginatedProducts = filteredProducts.slice(skip, skip + limit);
  return  {
        products: paginatedProducts,
        total: filteredProducts.length,
        skip: skip,
        limit: limit,
    };
}


  return data;
}

export async function fetchCategories(signal?: AbortSignal): Promise<Category[]>{
    const url = "https://dummyjson.com/products/categories";
    const response = await fetch(url, {signal});

    if (!response.ok){
        throw new Error("Не удалось загрузить категории")
    }

    const data: Category[] = await response.json();
    return data;
}

export async function fetchProductById(id:number, signal?: AbortSignal): Promise<Product> {
  const url = `https://dummyjson.com/products/${id}`;

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return await response.json();
}