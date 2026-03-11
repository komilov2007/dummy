export type ProductType = {
  id: number;
  title: string;
  price: number;
  category: string;
  description: string;
  thumbnail: string;
};

const BASE_URL = 'https://dummyjson.com';

export async function getProducts(): Promise<ProductType[]> {
  const res = await fetch(`${BASE_URL}/products`, {
    next: { revalidate: 30 },
  });

  if (!res.ok) {
    throw new Error('Products fetch xato');
  }

  const data = await res.json();
  return data.products;
}

export async function getProductById(id: string): Promise<ProductType> {
  const res = await fetch(`${BASE_URL}/products/${id}`, {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Product topilmadi');
  }

  return res.json();
}

export async function getCategories(): Promise<string[]> {
  const res = await fetch('https://dummyjson.com/products/category-list', {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error('Category xato');
  }

  return res.json();
}
