export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center px-4">
      <h2 className="text-4xl md:text-6xl font-bold mb-4 text-pink-600">
        Pevia
      </h2>
      <p className="text-lg md:text-2xl mb-8 text-gray-700">
        Wear. Feel. Love.
      </p>
      <a
        href="#products"
        className="bg-pink-600 text-white px-6 py-3 rounded-md hover:bg-pink-500 transition"
      >
        Shop Now
      </a>
    </section>
  );
}
