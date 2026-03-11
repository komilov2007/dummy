import { getProducts } from '@/service/api';
import {
  createProductAction,
  deleteProductAction,
  logoutAction,
  updateProductAction,
} from '@/service/action';

export default async function AdminPage() {
  const products = await getProducts();

  return (
    <div className="max-w-[1400px] mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Admin Panel</h1>

        <form action={logoutAction}>
          <button className="border border-black px-4 py-2 rounded-md hover:bg-black hover:text-white">
            Logout
          </button>
        </form>
      </div>

      <div className="border rounded-lg p-4 mb-6 bg-white">
        <h2 className="text-lg font-semibold mb-4">Create Product</h2>

        <form action={createProductAction} className="grid grid-cols-4 gap-3">
          <input
            name="title"
            placeholder="Title"
            className="border px-3 py-2 text-sm rounded-md"
            required
          />

          <input
            name="price"
            type="number"
            placeholder="Price"
            className="border px-3 py-2 text-sm rounded-md"
            required
          />

          <input
            name="category"
            placeholder="Category"
            className="border px-3 py-2 text-sm rounded-md"
            required
          />

          <input
            name="image"
            placeholder="Image URL"
            className="border px-3 py-2 text-sm rounded-md"
            required
          />

          {/* <textarea
            name="description"
            placeholder="Description"
            className="border px-3 py-2 text-sm rounded-md col-span-4 min-h-[80px]"
            required
          /> */}

          <button className="bg-black text-white text-sm py-2 rounded-md col-span-4">
            Create
          </button>
        </form>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {products.map((item) => (
          <div
            key={item.id}
            className="border rounded-lg bg-white overflow-hidden"
          >
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-full h-48 object-cover"
            />

            <div className="p-4">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{item.category}</p>
              <p className="text-sm font-medium mt-1">${item.price}</p>

              <p className="text-sm mt-3 text-gray-700">{item.description}</p>

              <form action={updateProductAction} className="grid gap-2 mt-4">
                <input type="hidden" name="id" value={item.id} />

                <input
                  name="title"
                  defaultValue={item.title}
                  className="border px-2 py-2 text-sm rounded-md"
                />

                <input
                  name="price"
                  type="number"
                  defaultValue={item.price}
                  className="border px-2 py-2 text-sm rounded-md"
                />

                {/* <input
                  name="category"
                  defaultValue={item.category}
                  className="border px-2 py-2 text-sm rounded-md"
                /> */}

                <input
                  name="image"
                  defaultValue={item.thumbnail}
                  className="border px-2 py-2 text-sm rounded-md"
                />

                {/* <textarea
                  name="description"
                  defaultValue={item.description}
                  className="border px-2 py-2 text-sm rounded-md"
                /> */}

                <button className="bg-black text-white py-2 text-sm rounded-md">
                  Update
                </button>
              </form>

              <form action={deleteProductAction} className="mt-2">
                <input type="hidden" name="id" value={item.id} />
                <button className="border border-black w-full py-2 text-sm rounded-md hover:bg-black hover:text-white">
                  Delete
                </button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
