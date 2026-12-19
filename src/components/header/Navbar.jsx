
import logo from "@/assets/icons/logo.png";
import shoppingBag from "@/assets/icons/shopping-bag.png";

import { Link, NavLink } from "react-router-dom";
import { useAuthModal } from "@/components/Auth/AuthModalContext";
import { useCart } from "@/features/courses/useCart";
import { useAuth } from "@/components/Auth/AuthContext";

const Navbar = () => {
  const { openAuthModal } = useAuthModal();
  const { user, isAuthenticated, loading } = useAuth();
  const { data, isLoading } = useCart();

  const cartCount = data?.cart?.items?.length ?? 0;

  return (
    <div className="w-full max-w-[1200px] mx-auto ">
      <div className="w-full flex justify-between items-center pt-5 sm:pt-6 lg:pt-8 px-3 sm:px-4 bg-transparent">

        {/* Logo */}
        <NavLink to="/"
          className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm md:text-base font-bold text-[#263238] no-underline whitespace-nowrap"
        >
          <img
            className="w-[25px] sm:w-[30px] md:w-[35px] lg:w-[40px]"
            src={logo}
            alt="logo"
          />
          <p className="m-0">هگزا اسکواد</p>
        </NavLink>

        {/* Navigation */}
        <nav className="hidden md:block">
          <ul className="flex gap-4 lg:gap-8 text-[#263238] list-none px-2 lg:px-4 font-[Yekan] text-sm lg:text-base m-0">

            <li>
              <NavLink to="/courses"
                className={({ isActive }) =>
                  isActive
                    ? "text-[#2196F3] border-b-2 border-b-[#2196F3] no-underline"
                    : "text-inherit no-underline"
                }
              >
                دوره ها
              </NavLink>
            </li>

            <li>
              <Link
                to="/teachers"
                className="no-underline text-inherit"
              >
                اساتید
              </Link>
            </li>

            <li>
              <Link
                to="/contact-us"
                className="no-underline text-inherit"
              >
                ارتباط با ما
              </Link>
            </li>

            <li>
              <NavLink
                to="/blogs"
                className={({ isActive }) =>
                  isActive
                    ? "text-[#2196F3] border-b-2 border-b-[#2196F3] no-underline"
                    : "text-inherit no-underline"
                }
              >
                اخبار و مقالات
              </NavLink>
            </li>

          </ul>
        </nav>

        {/* Cart + Login */}
        <div className="flex items-center gap-2 sm:gap-3 md:gap-4">

          {/* Cart */}
          <Link
            to="/cart"
            className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-full bg-white flex justify-center items-center shadow-md relative no-underline shrink-0"
          >
            {!isLoading && cartCount > 0 && (
              <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#2196F3] text-white text-[9px] sm:text-[10px] flex justify-center items-center border-2 border-[#E3F2FD] absolute -top-1 -right-1">
                {cartCount.toLocaleString("fa-IR")}
              </span>
            )}

            <img
              src={shoppingBag}
              className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6"
              alt="shopping bag"
            />
          </Link>

          {/* Login / Dashboard */}
          {!loading && (
            isAuthenticated ? (
              <Link
                to="/dashboard"
                className="px-3 py-2 sm:px-4 sm:py-2.5 md:px-5 md:py-3 lg:px-6 rounded-full bg-[#2196F3] text-white shadow-sm font-bold text-[11px] sm:text-xs md:text-sm lg:text-base no-underline whitespace-nowrap"
              >
                {user?.name || "حساب کاربری"}
              </Link>
            ) : (
              <button
                onClick={() => openAuthModal("register")}
                className="px-3 py-2 sm:px-4 sm:py-2.5 md:px-5 md:py-3 lg:px-6 text-[11px] sm:text-xs md:text-sm lg:text-base rounded-full bg-[#2196F3] text-white shadow-sm font-bold cursor-pointer whitespace-nowrap border-none"
              >
                ورود به حساب
              </button>
            )
          )}

        </div>
      </div>
    </div>
  );
};

export default Navbar;
