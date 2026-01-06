
import  { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { MDBContainer, MDBRow, MDBCol } from 'mdb-react-ui-kit';
import products from '../data/products.json';
import { Link } from 'react-router-dom';

interface Filters {
  brands: string[];
  priceRange: [number, number];
  discountRange: string;
}

function ProductListing() {
  const { categoryId } = useParams();
  
  const [filters, setFilters] = useState<Filters>({
    brands: [],
    priceRange: [200, 7000],
    discountRange: ''
  });
  
  const [showMoreBrands, setShowMoreBrands] = useState(false);
  
  // Get all unique brands from current category products
  const allBrands = useMemo(() => {
    const categoryProducts = products.filter((product: any) => product.category === categoryId);
    const brandCounts: { [key: string]: number } = {};
    categoryProducts.forEach((product: any) => {
      brandCounts[product.brand] = (brandCounts[product.brand] || 0) + 1;
    });
    return Object.entries(brandCounts)
      .map(([brand, count]) => ({ brand, count }))
      .sort((a, b) => b.count - a.count);
  }, [categoryId]);

  const discountRanges = [
    '10% and above',
    '20% and above', 
    '30% and above',
    '40% and above',
    '50% and above',
    '60% and above',
    '70% and above'
  ];
  
  const filteredProducts = useMemo(() => {
    let filtered = products.filter((product: any) => product.category === categoryId);
    
    // Filter by brands
    if (filters.brands.length > 0) {
      filtered = filtered.filter((product: any) => filters.brands.includes(product.brand));
    }
    
    // Filter by price range
    filtered = filtered.filter((product: any) => 
      product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1]
    );
    
    // Filter by discount range
    if (filters.discountRange) {
      const minDiscount = parseInt(filters.discountRange.split('%')[0]);
      filtered = filtered.filter((product: any) => {
        const productDiscount = parseInt(product.discount.split('%')[0]);
        return productDiscount >= minDiscount;
      });
    }
    
    return filtered;
  }, [categoryId, filters]);
  
  const getCategoryDisplayName = (category: string | undefined): string => {
    if (!category) return 'All Products';
        
    switch(category) {
      case 'men': return 'Men\'s Collection';
      case 'women': return 'Women\'s Collection';
      case 'kids': return 'Kids Collection';
      case 'westernwear': return 'Western Wear';
      case 'ethnic-wear': return 'Ethnic Wear';
      default: return category;
    }
  };

  const handleBrandFilter = (brand: string) => {
    setFilters(prev => ({
      ...prev,
      brands: prev.brands.includes(brand) 
        ? prev.brands.filter(b => b !== brand)
        : [...prev.brands, brand]
    }));
  };

  const handleDiscountFilter = (discount: string) => {
    setFilters(prev => ({
      ...prev,
      discountRange: prev.discountRange === discount ? '' : discount
    }));
  };

  const clearAllFilters = () => {
    setFilters({
      brands: [],
      priceRange: [200, 7000],
      discountRange: ''
    });
  };

  const displayedBrands = showMoreBrands ? allBrands : allBrands.slice(0, 7);

  return (
    <MDBContainer fluid className="py-4">
      <MDBRow>
        {/* Sidebar Filters */}
        <MDBCol md="3" className="pe-4">
          <div className="filters-sidebar">
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="mb-0 fw-bold">FILTERS</h6>
              <button 
                className="btn btn-link text-danger p-0" 
                style={{ fontSize: '12px', textDecoration: 'none' }}
                onClick={clearAllFilters}
              >
                CLEAR ALL
              </button>
            </div>

            {/* Brand Filter */}
            <div className="filter-section mb-4">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h6 className="mb-0 fw-bold text-uppercase" style={{ fontSize: '14px' }}>Brand</h6>
              </div>
              
              {displayedBrands.map(({ brand, count }) => (
                <div key={brand} className="form-check mb-1">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id={`brand-${brand}`}
                    checked={filters.brands.includes(brand)}
                    onChange={() => handleBrandFilter(brand)}
                  />
                  <label className="form-check-label d-flex justify-content-between w-100" htmlFor={`brand-${brand}`}>
                    <span style={{ fontSize: '13px' }}>{brand}</span>
                    <span style={{ fontSize: '11px', color: '#666' }}>({count})</span>
                  </label>
                </div>
              ))}
              
              {allBrands.length > 7 && (
                <button 
                  className="btn btn-link text-danger p-0 mt-2" 
                  style={{ fontSize: '12px', textDecoration: 'none' }}
                  onClick={() => setShowMoreBrands(!showMoreBrands)}
                >
                  {showMoreBrands ? '- Show Less' : `+ ${allBrands.length - 7} more`}
                </button>
              )}
            </div>

            {/* Price Filter */}
            <div className="filter-section mb-4">
              <h6 className="mb-3 fw-bold text-uppercase" style={{ fontSize: '14px' }}>Price</h6>
              <div className="price-range-container">
                <div className="d-flex gap-2 mb-2">
                  <span className="price-display">₹{filters.priceRange[0]} - ₹{filters.priceRange[1]}</span>
                </div>
                <input
                  type="range"
                  className="form-range"
                  min="200"
                  max="7000"
                  step="100"
                  value={filters.priceRange[1]}
                  onChange={(e) => setFilters(prev => ({
                    ...prev,
                    priceRange: [prev.priceRange[0], parseInt(e.target.value)]
                  }))}
                />
              </div>
            </div>

            {/* Discount Range Filter */}
            <div className="filter-section mb-4">
              <h6 className="mb-3 fw-bold text-uppercase" style={{ fontSize: '14px' }}>Discount Range</h6>
              
              {discountRanges.map((discount) => (
                <div key={discount} className="form-check mb-2">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="discountRange"
                    id={`discount-${discount}`}
                    checked={filters.discountRange === discount}
                    onChange={() => handleDiscountFilter(discount)}
                  />
                  <label className="form-check-label" htmlFor={`discount-${discount}`} style={{ fontSize: '13px' }}>
                    {discount}
                  </label>
                </div>
              ))}
            </div>
          </div>
        </MDBCol>

        {/* Products Grid */}
        <MDBCol md="9">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="mb-0 text-muted">{getCategoryDisplayName(categoryId)} - {filteredProducts.length} items</h2>
          </div>
          
          {filteredProducts.length === 0 ? (
            <div className="text-center py-5">
              <p className="text-muted">No products found with the selected filters.</p>
              <button className="btn btn-outline-primary" onClick={clearAllFilters}>
                Clear Filters
              </button>
            </div>
          ) : (
            <MDBRow>
              {filteredProducts.map((product: any) => (
                <MDBCol lg="3" md="4" sm="6" className="mb-4" key={product.id}>
                  <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div className="product-card h-100">
                      {/* Product Image */}
                      <div className="position-relative mb-2" style={{ backgroundColor: '#f8f9fa', borderRadius: '8px', overflow: 'hidden' }}>
                        <img
                          src={product.image}
                          alt={product.name}
                          style={{ 
                            width: '100%', 
                            height: '280px', 
                            objectFit: 'contain',
                            transition: 'transform 0.3s ease'
                          }}
                          className="product-image"
                        />
                      </div>
                      
                      {/* Product Info */}
                      <div className="px-1">
                        {/* Brand */}
                        <h6 className="fw-bold text-dark mb-1" style={{ fontSize: '14px' }}>
                          {product.brand}
                        </h6>
                        
                        {/* Product Name */}
                        <p className="text-muted mb-1" style={{ fontSize: '12px', lineHeight: '1.3' }}>
                          {product.name}
                        </p>
                        
                        {/* Rating */}
                        <div className="d-flex align-items-center mb-2">
                          <span className="me-1" style={{ fontSize: '12px', color: '#14958f', fontWeight: 'bold' }}>
                            {product.rating} ★
                          </span>
                          <span className="text-muted" style={{ fontSize: '10px' }}>
                            ({product.reviews})
                          </span>
                        </div>
                        
                        {/* Price */}
                        <div className="d-flex align-items-center">
                          <span className="fw-bold me-2" style={{ fontSize: '14px', color: '#282c3f' }}>
                            ₹{product.price}
                          </span>
                          <span className="text-muted text-decoration-line-through me-1" style={{ fontSize: '12px' }}>
                            ₹{product.originalPrice}
                          </span>
                          <span style={{ fontSize: '12px', color: '#ff905a', fontWeight: '500' }}>
                            {product.discount}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </MDBCol>
              ))}
            </MDBRow>
          )}
        </MDBCol>
      </MDBRow>
      
      <style>{`
        .filters-sidebar {
          border-right: 1px solid #e0e0e0;
          padding-right: 1rem;
        }
        
        .filter-section {
          border-bottom: 1px solid #f0f0f0;
          padding-bottom: 1rem;
        }
        
        .form-check-input:checked {
          background-color: #ff3f6c;
          border-color: #ff3f6c;
        }
        
        .form-range::-webkit-slider-thumb {
          background: #ff3f6c;
          border: 2px solid #ff3f6c;
        }
        
        .form-range::-moz-range-thumb {
          background: #ff3f6c;
          border: 2px solid #ff3f6c;
        }
        
        .form-range {
          accent-color: #ff3f6c;
        }
        
        .price-display {
          font-size: 13px;
          color: #ff3f6c;
          font-weight: 500;
        }
        
        .product-card:hover .product-image {
          transform: scale(1.05);
        }
        
        .product-card:hover {
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          border-radius: 8px;
        }
        
        .product-card {
          transition: all 0.3s ease;
          cursor: pointer;
        }
        
        .btn-link:hover {
          text-decoration: none;
        }
      `}</style>
    </MDBContainer>
  );
}

export default ProductListing;