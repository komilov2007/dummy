import Link from 'next/link';
import { ProductType } from '@/service/api';

export default function ProductCard({ product }: { product: ProductType }) {
  return (
    <div className="border p-4">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full h-44 object-cover mb-3"
      />

      <h3 className="text-lg font-semibold">{product.title}</h3>
      <p className="text-sm">{product.category}</p>
      <p className="mt-2 font-medium">${product.price}</p>

      <Link
        href={`/products/${product.id}`}
        className="inline-block mt-3 border px-3 py-2 text-sm"
      >
        More
      </Link>
    </div>
  );
}
