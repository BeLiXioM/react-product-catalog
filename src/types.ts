export type Product = {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    thumbnail: string;
}

export type ProductsResponse = {
    products: Product[];
    total: number;
    skip: number;
    limit: number;
}

export type Category = {
    slug: string;
    name: string;
    url: string;
}