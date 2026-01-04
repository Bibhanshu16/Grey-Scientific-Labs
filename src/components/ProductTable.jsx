import { Pencil, Trash2 } from "lucide-react";

export default function ProductTable({ products, onEdit, onDelete }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border rounded-lg overflow-hidden">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 text-left font-medium">Product Name</th>
            <th className="p-3 text-left font-medium">Category</th>
            <th className="p-3 text-left font-medium">Price</th>
            <th className="p-3 text-left font-medium">Stock</th>
            <th className="p-3 text-center font-medium">Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p) => (
            <tr
              key={p.id}
              className="border-t hover:bg-gray-50 transition"
            >

              <td className="p-3">
                <p className="font-medium text-gray-900">
                  {p.name}
                </p>
                <p className="text-sm text-gray-500">
                  {p.description || "—"}
                </p>
              </td>


              <td className="p-3">
                <span className="bg-gray-100 px-2 py-1 rounded text-sm">
                  {p.category}
                </span>
              </td>


              <td className="p-3 font-semibold">
                ${p.price}
              </td>


              <td className="p-3">
                <span
                  className={`px-2 py-1 rounded text-sm font-medium ${
                    p.stock <= 15
                      ? "bg-orange-100 text-orange-600"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {p.stock}
                </span>
              </td>


              <td className="p-3">
                <div className="flex justify-center gap-4">
                  <button
                    onClick={() => onEdit(p)}
                    className="text-blue-600 hover:text-blue-800"
                    title="Edit"
                  >
                    <Pencil size={18} />
                  </button>

                  <button
                    onClick={() => onDelete(p.id)}
                    className="text-red-600 hover:text-red-800"
                    title="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
