import { useMemo, useState } from 'react';
import { RICE_CATEGORIES } from '../data/products';
import ProductCard from './ProductCard';
import './ProductGrid.css';

export default function ProductGrid({ products, enableFilter = true }) {
  const [selectedCategory, setSelectedCategory] = useState('All Varieties');

  const filteredProducts = useMemo(() => {
    if (!enableFilter || selectedCategory === 'All Varieties') {
      return products;
    }
    return products.filter((p) => p.category === selectedCategory);
  }, [products, enableFilter, selectedCategory]);

  return (
    <div className="product-grid-shell">
      {enableFilter && (
        <div className="product-grid__filters" role="tablist" aria-label="Filter rice by category">
          {RICE_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                className={`product-grid__filter-btn ${active ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      <div className="product-grid">
        {filteredProducts.map((product, idx) => (
          <ProductCard key={product.id} product={product} index={idx} />
        ))}
      </div>
    </div>
  );
}

