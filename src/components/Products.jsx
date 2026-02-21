const products = [
  { id: 1, name: "Casual T-Shirt", price: "Rs. 1500", img: "/images/tshirt1.jpg" },
  { id: 2, name: "Trendy Kurti", price: "Rs. 2200", img: "/images/kurti1.jpg" },
  { id: 3, name: "Hoodie", price: "Rs. 2000", img: "/images/hoodie1.jpg" },
  { id: 4, name: "Denim Jeans", price: "Rs. 2500", img: "/images/jeans1.jpg" },
];

export default function Products() {
  return (
    <section id="products" className="py-16 px-6 max-w-7xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-pink-600">
        Our Products
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:scale-105 transition">
            <img src={product.img} alt={product.name} className="w-full h-64 object-cover" />
            <div className="p-4">
              <h3 className="font-semibold text-lg">{product.name}</h3>
              <p className="text-pink-600 font-bold mt-2">{product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
