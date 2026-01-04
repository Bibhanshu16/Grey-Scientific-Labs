import { useEffect, useState } from "react";

export default function ProductForm({
  products,
  setProducts,
  editingProduct,
  setEditingProduct,
  closeModal
}) {
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: ""
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingProduct) setForm(editingProduct);
  }, [editingProduct]);

  const validate = () => {
    const err = {};
    if (!form.name) err.name = "Name is required";
    if (!form.price) err.price = "Price is required";
    if (!form.category) err.category = "Category is required";
    return err;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    if (Object.keys(err).length) return setErrors(err);

    if (editingProduct) {
      setProducts(products.map(p =>
        p.id === editingProduct.id ? form : p
      ));
    } else {
      setProducts([...products, { ...form, id: Date.now() }]);
    }

    setEditingProduct(null);
    closeModal();
  };

  return (
    <>
      <h2 className="text-xl font-semibold mb-4">
        {editingProduct ? "Edit Product" : "Add New Product"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm font-medium">Name *</label>
          <input
            className="w-full border rounded px-3 py-2"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
          />
          {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm font-medium">Price *</label>
            <input
              type="number"
              className="w-full border rounded px-3 py-2"
              value={form.price}
              onChange={e => setForm({ ...form, price: e.target.value })}
            />
          </div>

          <div>
            <label className="text-sm font-medium">Stock</label>
            <input
              type="number"
              className="w-full border rounded px-3 py-2"
              value={form.stock}
              onChange={e => setForm({ ...form, stock: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium">Category *</label>
          <select
            className="w-full border rounded px-3 py-2"
            value={form.category}
            onChange={e => setForm({ ...form, category: e.target.value })}
          >
            <option value="">Select category</option>
            <option>Electronics</option>
            <option>Food & Beverages</option>
            <option>Furniture</option>
            <option>Sports</option>
          </select>
          {errors.category && <p className="text-red-500 text-sm">{errors.category}</p>}
        </div>

        <div>
          <label className="text-sm font-medium">Description</label>
          <textarea
            className="w-full border rounded px-3 py-2"
            rows="3"
            value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })}
          />
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={closeModal}
            className="px-4 py-2 border rounded"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            {editingProduct ? "Update" : "Add Product"}
          </button>
        </div>
      </form>
    </>
  );
}
