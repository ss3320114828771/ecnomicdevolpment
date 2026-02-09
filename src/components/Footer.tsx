export default function Footer() {
  return (
    <footer className="bg-black/90 text-gray-400 py-10 text-center border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4">
        <p>© 2026 Economic Development Portal. All rights reserved.</p>
        <div className="flex justify-center space-x-4 mt-4">
          <span className="hover:text-white cursor-pointer">Privacy</span>
          <span className="hover:text-white cursor-pointer">Terms</span>
          <span className="hover:text-white cursor-pointer">Safety Policy</span>
        </div>
      </div>
    </footer>
  );
}