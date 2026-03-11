import { getProductById } from '@/service/api';

export default async function ProductMorePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    return <p>Product topilmadi</p>;
  }

  return (
    <div className="max-w-4xl mx-auto border p-4">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full h-72 object-cover mb-4"
      />

      <h1 className="text-2xl font-bold">{product.title}</h1>
      <p className="mt-2 text-sm">{product.category}</p>
      <p className="mt-2 font-medium">${product.price}</p>
      <p className="mt-4">{product.description}</p>
    </div>
  );
}
