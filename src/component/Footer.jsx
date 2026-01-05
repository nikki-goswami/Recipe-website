import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-3">
              Recipe<span className="text-green-500">Hub</span>
            </h2>
            <p className="text-sm leading-relaxed">
              Discover delicious recipes, cooking tips, and food inspiration
              from around the world.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">Home</li>
              <li className="hover:text-white cursor-pointer">Recipes</li>
              <li className="hover:text-white cursor-pointer">Categories</li>
              <li className="hover:text-white cursor-pointer">About Us</li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">Breakfast</li>
              <li className="hover:text-white cursor-pointer">Lunch</li>
              <li className="hover:text-white cursor-pointer">Dinner</li>
              <li className="hover:text-white cursor-pointer">Desserts</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold mb-4">Newsletter</h3>
            <p className="text-sm mb-4">
              Subscribe to get weekly tasty recipes 🍕
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-3 py-2 rounded-l-md bg-gray-800 text-sm outline-none"
              />
              <button className="bg-green-500 px-4 py-2 rounded-r-md text-white text-sm hover:bg-green-600">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-8"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} RecipeHub. All rights reserved.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4">
            <span className="p-2 bg-gray-800 rounded-full hover:bg-green-500 cursor-pointer">
              <Facebook size={18} />
            </span>
            <span className="p-2 bg-gray-800 rounded-full hover:bg-green-500 cursor-pointer">
              <Instagram size={18} />
            </span>
            <span className="p-2 bg-gray-800 rounded-full hover:bg-green-500 cursor-pointer">
              <Twitter size={18} />
            </span>
            <span className="p-2 bg-gray-800 rounded-full hover:bg-green-500 cursor-pointer">
              <Youtube size={18} />
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
