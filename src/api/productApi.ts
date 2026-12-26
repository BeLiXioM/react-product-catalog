import type {Product, ProductsResponse} from "../types";
import type { Category } from "../types";
import type { SortOrder } from "../types";

export async function fetchProducts(
  query: string,
  category: string,
  sortOrder: SortOrder,
  signal?: AbortSignal
): Promise<Product[]> {
  const cleanQuery = query.trim();
  const params = new URLSearchParams();

  if (cleanQuery !== "") {
    params.set("q", cleanQuery);
    params.set("limit", "0");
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
    return data.products.filter(product => product.category === category);
  }

  return data.products;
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