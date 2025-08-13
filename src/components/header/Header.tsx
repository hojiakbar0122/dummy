import { ChefHat, Heart, Search, ShoppingCart, User } from "lucide-react";
import { useState } from "react";
import { Link} from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <ChefHat className="h-8 w-8 text-orange-500" />
            <span className="text-xl font-bold text-foreground">
              Recipe Haven
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-sm font-medium text-foreground hover:text-orange-500 transition-colors"
            >
              Home
            </Link>
            <Link
              to="/recipes"
              className="text-sm font-medium text-foreground hover:text-orange-500 transition-colors"
            >
              Recipes
            </Link>
            <Link
              to="/categories"
              className="text-sm font-medium text-foreground hover:text-orange-500 transition-colors"
            >
              Categories
            </Link>
            <Link
              to="/meal-planner"
              className="text-sm font-medium text-foreground hover:text-orange-500 transition-colors"
            >
              Meal Planner
            </Link>
            <Link
              to="/shop"
              className="text-sm font-medium text-foreground hover:text-orange-500 transition-colors"
            >
              Shop
            </Link>
          </nav>

          {/* Search Bar */}
          <div className="hidden lg:flex items-center space-x-2 flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search recipes..."
                className="w-full pl-10 pr-4 py-2 text-sm bg-muted rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            <button
              className="hidden sm:flex p-2 rounded hover:bg-gray-100"
              title="Favorites"
            >
              <Heart className="h-5 w-5" />
            </button>
            <button
              className="hidden sm:flex p-2 rounded hover:bg-gray-100"
              title="Shopping Cart"
            >
              <ShoppingCart className="h-5 w-5" />
            </button>
            <button
              className="p-2 rounded hover:bg-gray-100"
              title="User Account"
            >
              <User className="h-5 w-5" />
            </button>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded hover:bg-gray-100"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              title="Toggle menu"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t py-4">
            <nav className="flex flex-col space-y-4">
              <Link
                to="/"
                className="text-sm font-medium text-foreground hover:text-orange-500 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/recipes"
                className="text-sm font-medium text-foreground hover:text-orange-500 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Recipes
              </Link>
              <Link
                to="/categories"
                className="text-sm font-medium text-foreground hover:text-orange-500 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Categories
              </Link>
              <Link
                to="/meal-planner"
                className="text-sm font-medium text-foreground hover:text-orange-500 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Meal Planner
              </Link>
              <Link
                to="/shop"
                className="text-sm font-medium text-foreground hover:text-orange-500 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Shop
              </Link>

              {/* Mobile Search */}
              <div className="pt-4 border-t">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search recipes..."
                    className="w-full pl-10 pr-4 py-2 text-sm bg-muted rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
