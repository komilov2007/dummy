'use client';

import { ProductType } from '@/service/api';
import { useEffect, useState } from 'react';
import ProductList from '../ProductList';

export default function SearchFilter({
  initialProducts,
  categories,
}: {
  initialProducts: ProductType[];
  categories: string[];
}) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [products, setProducts] = useState<ProductType[]>(initialProducts);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);

        let url = 'https://dummyjson.com/products?limit=0';

        if (search.trim()) {
          url = `https://dummyjson.com/products/search?q=${encodeURIComponent(search)}`;
        } else if (category !== 'all') {
          url = `https://dummyjson.com/products/category/${encodeURIComponent(category)}`;
        }

        const res = await fetch(url);
        const data = await res.json();

        let filtered: ProductType[] = data.products || [];

        if (category !== 'all' && search.trim()) {
          filtered = filtered.filter((item) => item.category === category);
        }

        setProducts(filtered);
      } catch (error) {
        console.log(error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, [search, category]);

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3 mt-4">
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-3 py-2 w-full"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border px-3 py-2"
        >
          <option value="all">All</option>
          {categories.map((item, index) => (
            <option key={`${item}-${index}`} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="mt-6">Loading...</p>
      ) : (
        <ProductList products={products} />
      )}
    </div>
  );
}
