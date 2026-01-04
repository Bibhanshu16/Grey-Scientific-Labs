import { Pencil, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const FALLBACK_IMAGE =
  "https://unsplash-assets.imgix.net/empty-states/photos.png?auto=format&fit=crop&q=60?w=800&q=80&auto=format";

export default function ProductCard({ products, onEdit, onDelete }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
      {products.map((p) => (
        <LazyCard
          key={p.id}
          product={p}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}



function LazyCard({ product, onEdit, onDelete }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [img, setImg] = useState(
    product.image
      ? `${product.image}?w=800&q=80&auto=format`
      : FALLBACK_IMAGE
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);


  if (!isVisible) {
    return (
      <div
        ref={ref}
        className="h-72 rounded-xl border bg-gray-100 animate-pulse"
      />
    );
  }


  return (
    <div
      ref={ref}
      className="group relative rounded-xl overflow-hidden shadow-sm hover:shadow-md transition"
      style={{
        backgroundImage: `url(${img})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >

      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition" />


      <div className="relative z-10 p-5 h-full flex flex-col justify-between text-white">

        <div className="flex justify-end">
          <span
            className={`text-xs font-medium px-3 py-1 rounded-full ${
              product.stock <= 15
                ? "bg-orange-100 text-orange-600"
                : "bg-green-100 text-green-700"
            }`}
          >
            {product.stock} in stock
          </span>
        </div>


        <div className="mt-20">
          <h3 className="text-lg font-semibold">
            {product.name}
          </h3>

          <p className="text-sm text-blue-200 mt-1">
            {product.category}
          </p>

          <p className="text-sm text-gray-200 mt-2 line-clamp-2">
            {product.description}
          </p>
        </div>


        <div className="mt-4 text-xl font-bold">
          ${product.price}
        </div>
      </div>


      <div className="absolute bottom-4 right-4 z-20 flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => onEdit(product)}
          className="p-2 rounded-full bg-white text-blue-600 shadow hover:bg-blue-50"
          title="Edit"
        >
          <Pencil size={16} />
        </button>

        <button
          onClick={() => onDelete(product.id)}
          className="p-2 rounded-full bg-white text-red-600 shadow hover:bg-red-50"
          title="Delete"
        >
          <Trash2 size={16} />
        </button>
      </div>


      <img
        src={img}
        alt=""
        className="hidden"
        onError={() => setImg(FALLBACK_IMAGE)}
      />
    </div>
  );
}
