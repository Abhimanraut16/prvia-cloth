export default function Footer() {
  return (
    <footer className="bg-white mt-16 py-8 shadow-inner">
      <div className="max-w-7xl mx-auto text-center text-gray-600">
        <p>&copy; {new Date().getFullYear()} Pevia. All Rights Reserved.</p>
        <div className="flex justify-center mt-4 space-x-4">
          <a href="#" className="hover:text-pink-600">Instagram</a>
          <a href="#" className="hover:text-pink-600">Facebook</a>
          <a href="#" className="hover:text-pink-600">WhatsApp</a>
        </div>
      </div>
    </footer>
  );
}
