import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';
import SocialMediaContact from '../components/SocialMediaContact';

function Collections() {
    const { category } = useParams();

    // Filter products by category
    const filteredProducts = useMemo(() => {
        if (!category || category === 'all') {
            return PRODUCTS;
        }
        return PRODUCTS.filter(product => product.category === category);
    }, [category]);

    // Get category information
    const categoryInfo = useMemo(() => {
        const categories = {
            'hijabs': {
                title: 'Premium Hijabs',
                description: 'Luxurious, breathable fabrics in elegant designs. Available in various colors and styles to match every occasion.',
                icon: '🧕'
            },
            'niqabi': {
                title: 'Niqabi Hijab',
                description: 'Modest and elegant niqabi hijabs with premium face veil. Designed for comfort and complete coverage with breathable fabrics.',
                icon: '👤'
            },
            'hajj-umrah': {
                title: 'Hijab For Haj and Umrah',
                description: 'Specially designed hijabs for pilgrimage. Lightweight, quick-dry fabrics perfect for the sacred journey to Mecca.',
                icon: '🕋'
            },
            'sports': {
                title: 'Sports Hijab',
                description: 'Performance hijabs for active lifestyles. Moisture-wicking, secure fit, and breathable materials for all your sports activities.',
                icon: '⚽'
            },
            'jallabiyas': {
                title: "Men's Jallabiyas",
                description: 'Comfortable, elegant jallabiyas for everyday wear and special occasions. Premium quality cotton and blends.',
                icon: '👔'
            },
            'couples': {
                title: 'Couples Sets',
                description: 'Matching hijab and jallabiya sets for couples. Perfect for special occasions, Eid, and family gatherings.',
                icon: '💑'
            },
            'all': {
                title: 'All Collections',
                description: 'Browse our complete range of premium Islamic fashion for the modern Muslim family.',
                icon: '✨'
            }
        };

        return categories[category] || categories['all'];
    }, [category]);

    return (
        <main className="collections-page">
            {/* Category Header */}
            <section className="category-header">
                <div className="category-header-content">
                    <span className="category-icon">{categoryInfo.icon}</span>
                    <h1>{categoryInfo.title}</h1>
                    <p>{categoryInfo.description}</p>
                    <div className="breadcrumb">
                        <Link to="/">Home</Link>
                        <span>/</span>
                        <span>Collections</span>
                        <span>/</span>
                        <span>{categoryInfo.title}</span>
                    </div>
                </div>
            </section>

            {/* Products Grid */}
            <section className="products-section">
                <div className="container">
                    {filteredProducts.length > 0 ? (
                        <>
                            <div className="products-count">
                                <p>Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}</p>
                            </div>
                            <div className="products-grid">
                                {filteredProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        </>
                    ) : (
                        <div className="no-products">
                            <p>No products found in this category.</p>
                            <Link to="/collections/all" className="btn btn-primary">View All Products</Link>
                        </div>
                    )}
                </div>
            </section>

            {/* Social Media Contact Section */}
            <SocialMediaContact />
        </main>
    );
}

export default Collections;
