import React, { useState } from "react";
import { Search, ShoppingCart, User, Menu, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { cart } = useCart();
  const cartCount = cart?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  function handleSearchSubmit(e) {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${query.trim()}`);
    }
  }

  return (
    <header className="w-full bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left: Logo */}
          <div className="flex items-center min-w-0">
            <button
              className="flex items-center gap-3  cursor-pointer"
              aria-label="Go to home"
              onClick={() => navigate("/")}
            >
              <svg
                width="290"
                height="30"
                viewBox="0 0 290 30"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M23.6588 30H6.34119C2.85356 30 0 27.1464 0 23.6588V6.34116C0 2.85335 2.85356 -3.02039e-05 6.34119 -3.02039e-05H23.6588C27.1465 -3.02039e-05 30 2.85335 30 6.34116V23.6588C30 27.1464 27.1465 30 23.6588 30Z"
                  fill="#FF2B85"
                ></path>
                <path
                  d="M23.805 9.72503C23.7913 9.74972 23.7773 9.77406 23.7616 9.79788C23.7262 9.85216 23.6844 9.90242 23.6315 9.93902C23.449 10.0661 23.3207 9.94024 23.2026 9.80471C22.4675 8.96051 21.6715 8.14328 20.6995 7.57191C20.6445 7.53986 20.5881 7.50747 20.5459 7.46019C20.5037 7.41291 20.4769 7.34637 20.493 7.2849C20.5042 7.24358 20.5328 7.20961 20.5631 7.17879C20.6406 7.09999 20.7284 7.0317 20.8252 6.97794C21.0609 6.84713 21.3214 6.76448 21.588 6.72946C22.6043 6.59515 23.6689 7.18177 23.97 8.18724C24.1223 8.69417 24.0608 9.26152 23.8047 9.72468L23.805 9.72503ZM22.8265 16.0104C22.537 16.9488 21.7695 17.8821 20.8867 17.9823C20.0036 18.0824 19.5858 17.6812 19.2835 16.6341C18.9817 15.5869 17.7967 14.3059 17.274 13.7487C16.7513 13.1918 16.7629 12.0998 17.6459 11.4535C18.062 11.149 18.5885 11.0723 19.0295 11.0762C19.5243 11.0804 19.9106 11.1861 19.9106 11.1861C20.8014 11.4548 21.44 11.8547 21.8937 12.3126C23.2606 13.6919 22.954 15.5959 22.8261 16.01L22.8265 16.0104ZM14.9407 21.1412C14.9363 21.1416 14.9321 21.1412 14.9277 21.1412H14.9151C13.2152 21.1309 11.8411 19.93 11.8411 18.7237C11.8411 18.3064 12.0236 18.0922 12.4771 18.2052C12.7394 18.2705 13.8189 18.5429 14.8011 18.548H14.9309C14.95 18.548 15.0097 18.5484 15.0536 18.548C16.036 18.5429 17.1155 18.2705 17.3777 18.2052C17.8314 18.0922 18.0138 18.3067 18.0138 18.7237C18.0138 19.93 16.6396 21.1309 14.9398 21.1407L14.9407 21.1412ZM8.96915 17.9938C8.08608 17.8936 7.31911 16.9603 7.02913 16.0219C6.9013 15.6074 6.59469 13.7033 7.96158 12.3245C8.41564 11.8666 9.0539 11.4663 9.9445 11.198C9.9445 11.198 10.3313 11.0923 10.8258 11.0881C11.2667 11.0842 11.7936 11.1609 12.2094 11.4654C13.0924 12.1118 13.1038 13.2032 12.5811 13.7606C12.0584 14.3178 10.8736 15.5985 10.5717 16.646C10.2699 17.6931 9.8517 18.0943 8.96863 17.9942L8.96915 17.9938ZM6.36827 9.93902C6.31539 9.90242 6.27371 9.85216 6.23817 9.79788C6.22293 9.77441 6.2084 9.74972 6.19474 9.72503C5.93856 9.26205 5.8771 8.69452 6.02926 8.18759C6.3308 7.18177 7.39528 6.5955 8.41178 6.72981C8.6783 6.76483 8.93886 6.84748 9.17455 6.97847C9.27139 7.03222 9.35964 7.10034 9.43722 7.17931C9.46751 7.20996 9.49605 7.2441 9.50708 7.28543C9.52337 7.34672 9.49693 7.41326 9.4542 7.46071C9.412 7.50799 9.35579 7.54039 9.30081 7.57243C8.32861 8.14328 7.53274 8.96104 6.79764 9.80523C6.67962 9.94112 6.55126 10.0665 6.36862 9.93954L6.36827 9.93902ZM14.9277 15.9084C15.7737 15.9084 16.4592 16.0923 16.4592 16.4192C16.4592 16.7463 15.7737 17.4834 14.9277 17.4834C14.082 17.4834 13.3964 16.7463 13.3964 16.4192C13.3964 16.0923 14.082 15.9084 14.9277 15.9084ZM24.6014 11.8782C24.5993 11.8713 24.5972 11.864 24.5933 11.8564C24.4181 11.488 24.6774 11.2152 24.6774 11.2152H24.6765C24.7387 11.1418 24.7966 11.0664 24.8516 10.9883C25.4916 10.095 25.6755 8.88942 25.3088 7.8132C25.2197 7.55107 24.5853 7.66821 24.4361 7.42779C24.372 7.32465 24.3969 7.15585 24.4301 6.98057C24.4412 6.93364 24.4501 6.88548 24.4569 6.83768C24.4902 6.65224 24.5075 6.47748 24.4121 6.38362C24.3179 6.29152 24.2172 6.20379 24.1111 6.12061L24.0481 6.07035C23.348 5.54118 22.4625 5.29568 21.5811 5.33945C20.8115 5.37798 19.9929 5.62908 19.4058 6.14915L19.4051 6.14793C19.4051 6.14793 18.9799 6.48518 18.4168 6.3022C18.4013 6.29712 18.3859 6.29292 18.3711 6.28906C17.7743 6.08314 17.1637 5.91766 16.5378 5.8217C16.0286 5.74413 15.514 5.7049 14.9995 5.7049C13.81 5.7049 12.6664 5.91293 11.5975 6.28941C11.5818 6.29327 11.566 6.298 11.5497 6.30307C10.9747 6.48904 10.6015 6.15651 10.6015 6.15651C9.49693 5.17958 7.27848 4.94213 5.82771 6.16631C4.24071 7.50589 4.15246 9.84008 5.32463 11.2159H5.32375C5.32375 11.2159 5.58256 11.4889 5.40763 11.8573C5.40763 11.8573 5.40763 11.858 5.40728 11.8585C4.72173 13.2668 4.33667 14.8251 4.33667 16.4325C4.33667 22.0978 9.11064 26.2216 14.9999 26.2216C20.8891 26.2216 25.6631 22.0978 25.6631 16.4325C25.6631 14.8324 25.2806 13.2813 24.6019 11.8782H24.6014Z"
                  fill="white"
                ></path>
              </svg>
            </button>
            <span
              className="hidden sm:inline-block text-lg font-semibold text-gray-900 cursor-pointer"
              onClick={() => navigate("/")}
            >
              Foodpanda
            </span>
          </div>

          {/* Middle: Search (desktop only) */}
          <div className="flex-1 px-4 hidden md:flex">
            <form
              onSubmit={handleSearchSubmit}
              className="w-full"
              role="search"
            >
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  className="block w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pl-10 pr-3 text-sm placeholder-gray-400 focus:border-pink-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-pink-500"
                  placeholder="Search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
            </form>
          </div>

          {/* Right: Desktop icons */}
          <div className="flex items-center gap-4">
            <nav className="hidden lg:flex items-center gap-4">
              <Link
                to="/products"
                className="text-sm text-gray-700 hover:text-pink-600"
              >
                Products
              </Link>
              <Link
                to="/orders"
                className="text-sm text-gray-700 hover:text-pink-600"
              >
                Orders
              </Link>
              <Link
                to="/track-order"
                className="text-sm text-gray-700 hover:text-pink-600"
              >
                Track Order
              </Link>
            </nav>

            {/* Cart */}
            <button
              onClick={() => navigate("/cart")}
              aria-label={`Open cart, ${cartCount} items`}
              className="relative inline-flex items-center rounded-md px-3 py-2 text-sm font-medium hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-pink-500"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-2 inline-flex items-center justify-center rounded-full bg-pink-600 px-2 py-0.5 text-xs font-semibold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Profile */}
            <button
              onClick={() => navigate("/profile")}
              className="hidden sm:inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-pink-500"
            >
              <User className="h-5 w-5" />
              <span className="text-sm text-gray-700">Account</span>
            </button>

            {/* Mobile toggle */}
            <button
              className="md:hidden p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile panel */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <div className="px-4 py-3 space-y-3">
            <form onSubmit={handleSearchSubmit} role="search">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  className="block w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pl-10 pr-3 text-sm placeholder-gray-400 focus:border-pink-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-pink-500"
                  placeholder="Search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
            </form>

            <nav className="flex flex-col gap-2">
              <Link
                to="/products"
                className="block rounded-md px-3 py-2 text-base text-gray-700 hover:bg-gray-50"
              >
                Products
              </Link>
              <Link
                to="/orders"
                className="block rounded-md px-3 py-2 text-base text-gray-700 hover:bg-gray-50"
              >
                Orders
              </Link>
              <Link
                to="/track-order"
                className="block rounded-md px-3 py-2 text-base text-gray-700 hover:bg-gray-50"
              >
                Track Order
              </Link>
              <button
                onClick={() => navigate("/cart")}
                className="flex items-center gap-2 rounded-md px-3 py-2 text-base text-gray-700 hover:bg-gray-50"
              >
                <ShoppingCart className="h-5 w-5" />
                Cart ({cartCount})
              </button>
              <button
                onClick={() => navigate("/profile")}
                className="flex items-center gap-2 rounded-md px-3 py-2 text-base text-gray-700 hover:bg-gray-50"
              >
                <User className="h-5 w-5" />
                Account
              </button>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
