import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { PRODUCTS, RICE_CATEGORIES, getStartingPriceInr } from '../data/products';
import { useCurrency } from '../context/CurrencyContext';
import { usePageTitle } from '../hooks/usePageTitle';
import { EDITORIAL_EASE } from '../animations/variants';
import './Products.css';

export default function Products() {
  usePageTitle('Rice Collection | VAYAL');
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Varieties');
  const [sortBy, setSortBy] = useState('featured');
  const { exchangeNote } = useCurrency();

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    const list = PRODUCTS.filter((p) => {
      const matchesCat =
        selectedCategory === 'All Varieties' || p.category === selectedCategory;
      const matchesQuery =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.tamilName.toLowerCase().includes(query) ||
        p.origin.toLowerCase().includes(query) ||
        p.shortDescription.toLowerCase().includes(query);

      return matchesCat && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => getStartingPriceInr(a) - getStartingPriceInr(b));
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => getStartingPriceInr(b) - getStartingPriceInr(a));
    }
    return list;
  }, [search, selectedCategory, sortBy]);

  const resetFilters = () => {
    setSearch('');
    setSelectedCategory('All Varieties');
    setSortBy('featured');
  };

  return (
    <div className="products-page">
      <section className="products-hero">
        <div className="container">
          <motion.div
            className="products-hero__inner"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          >
            <span className="eyebrow eyebrow--gold">
              <span className="tamil-script">தமிழ் மரபு அரிசி</span> · Village Marketplace
            </span>
            <h1 className="display-heading display-heading--light products-hero__title">
              Traditional Tamil Rice Collections
            </h1>
            <p className="products-hero__desc">
              Select from heirloom red, black, aromatic samba, and classic white rice varieties—each
              offered in 500g, 1kg, 5kg, and 10kg packs.
            </p>
            <p className="products-hero__note">Sample demo prices shown · {exchangeNote}</p>
          </motion.div>
        </div>
      </section>

      <section className="section products-catalog grain-surface">
        <div className="container">
          <div className="products-toolbar">
            <div className="products-search">
              <Search size={18} className="products-search__icon" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search Mapillai Samba, Karuppu Kavuni, Thanjavur..."
                aria-label="Search rice varieties"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="products-search__clear"
                  aria-label="Clear search"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div className="products-sort">
              <SlidersHorizontal size={16} />
              <label htmlFor="sort-select" className="sr-only">
                Sort products
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Curated Order</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="products-categories" role="tablist" aria-label="Rice categories">
            {RICE_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`product-grid__filter-btn ${active ? 'is-active' : ''}`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="products-empty">
              <h3>No matching rice varieties found</h3>
              <p>Try clearing your search or switching back to all heritage varieties.</p>
              <button type="button" onClick={resetFilters} className="btn btn--primary">
                Show All Varieties
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

