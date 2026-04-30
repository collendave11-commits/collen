import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { sampleProducts, sampleCategories } from '../data/db';

const ShopPage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    setProducts(sampleProducts);
    setCategories(sampleCategories);
    setFilteredProducts(sampleProducts);
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      setFilteredProducts(products.filter(p => p.category_id === parseInt(selectedCategory)));
    } else {
      setFilteredProducts(products);
    }
  }, [selectedCategory, products]);

  return (
    <div className="shop-page">
      <h1>Shop</h1>
      <div className="filters">
        <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat.category_id} value={cat.category_id}>{cat.name}</option>
          ))}
        </select>
      </div>
      <div className="products-grid">
        {filteredProducts.map(product => (
          <ProductCard key={product.product_id} product={product} categories={categories} />
        ))}
      </div>
    </div>
  );
};

export default ShopPage;