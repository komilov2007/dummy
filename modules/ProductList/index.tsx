import ProductCard from '@/modules/ProductCard';
import { ProductType } from '@/service/api';

export default function ProductList({ products }: { products: ProductType[] }) {
  if (!products.length) {
    return <p className="mt-6">Product topilmadi</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
