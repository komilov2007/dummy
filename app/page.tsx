import SearchFilter from '@/modules/Search';
import { getCategories, getProducts } from '@/service/api';

export default async function HomePage() {
  const products = await getProducts();
  const categories = await getCategories();

  return (
    <section className="max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold">Products</h1>
      <p className="text-sm mt-2">Simple product list</p>

      <SearchFilter initialProducts={products} categories={categories} />
    </section>
  );
}
