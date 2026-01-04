import { useState } from "react";
import { initialProducts } from "./data/products";
import useDebounce from "./hooks/useDebounce";

import ProductTable from "./components/ProductTable";
import ProductCard from "./components/ProductCard";
import ProductForm from "./components/ProductForm";
import Pagination from "./components/Pagination";
import SearchBar from "./components/SearchBar";
import ViewToggle from "./components/ViewToggle";
import Modal from "./components/Modal";

function App() {
  const [products, setProducts] = useState(initialProducts);
  const [view, setView] = useState("list");
  const [search, setSearch] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 🔍 Debounced search
  const debouncedSearch = useDebounce(search, 500);

  // 📄 Pagination
  const [itemsPerPage, setItemsPerPage] = useState(6);
  const [currentPage, setCurrentPage] = useState(1);

  // 🔎 Filter products
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const totalItems = filteredProducts.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);

  const paginatedProducts = filteredProducts.slice(
    startIndex,
    endIndex
  );

  // 🗑️ DELETE PRODUCT (IMPORTANT)
  const handleDeleteProduct = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );
    if (!confirmDelete) return;

    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="max-w-7xl mx-auto p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Grey Scientific Labs</h1>
          <p className="text-gray-500">Manage your inventory</p>
        </div>

        <button
          onClick={() => {
            setEditingProduct(null);
            setIsModalOpen(true);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          + Add Product
        </button>
      </div>

      {/* SEARCH + VIEW TOGGLE */}
      <div className="flex justify-between items-center mb-4">
        <SearchBar search={search} setSearch={setSearch} />
        <ViewToggle view={view} setView={setView} />
      </div>

      {/* PRODUCTS COUNT */}
      <p className="text-sm text-gray-500 mb-4">
        {totalItems} products found
      </p>

      {/* PRODUCT LIST */}
      {view === "list" ? (
        <ProductTable
          products={paginatedProducts}
          onEdit={(product) => {
            setEditingProduct(product);
            setIsModalOpen(true);
          }}
          onDelete={handleDeleteProduct}
        />
      ) : (
        <ProductCard
          products={paginatedProducts}
          onEdit={(product) => {
            setEditingProduct(product);
            setIsModalOpen(true);
          }}
          onDelete={handleDeleteProduct}
        />
      )}

      {/* PAGINATION */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
        itemsPerPage={itemsPerPage}
        setItemsPerPage={setItemsPerPage}
        startIndex={startIndex}
        endIndex={endIndex}
        totalItems={totalItems}
      />

      {/* MODAL + FORM */}
      <Modal
        open={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingProduct(null);
        }}
      >
        <ProductForm
          products={products}
          setProducts={setProducts}
          editingProduct={editingProduct}
          setEditingProduct={setEditingProduct}
          closeModal={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
}

export default App;
