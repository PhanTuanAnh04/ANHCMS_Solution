import React, { useState, useEffect } from 'react';
import productService from '../services/productService';
import categoryProductService from '../services/categoryProductService';
import blogService from '../services/blogService';

const HomePage = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [posts, setPosts] = useState([]);
    const [activeCategory, setActiveCategory] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [p, c, b] = await Promise.all([
                    productService.getAllProducts(),
                    categoryProductService.getAllCategoryProducts(),
                    blogService.getAllPosts()
                ]);
                setProducts(p);
                setCategories(c);
                setPosts(b);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const filteredProducts = products;

    if (loading) return (
        <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
            <div className="spinner-border text-primary" role="status"></div>
        </div>
    );

    return (
        <div>
            {/* TOPBAR */}
            <div className="topbar">
                <div className="container d-flex justify-content-between">
                    <span>📞 Hotline: 0909.xxx.xxx &nbsp;|&nbsp; ✉ support@anhtech.store</span>
                    <div>
                        <a href="#">👤 Đăng nhập</a>
                        <a href="#">Đăng ký</a>
                    </div>
                </div>
            </div>

            {/* HEADER */}
            <header className="main-header">
                <div className="container d-flex align-items-center gap-4">
                    <a href="#" className="logo">💻 Anh<span>Tech</span>.Store</a>
                    <div className="search-bar flex-grow-1">
                        <input type="text" placeholder="Tìm kiếm chuột gaming, bàn phím cơ, tai nghe..." />
                        <button>🔍</button>
                    </div>
                    <div className="cart-icon">
                        🛒
                        <span className="cart-badge">0</span>
                    </div>
                </div>
            </header>

            {/* NAV */}
            <nav className="main-nav">
                <div className="container">
                    {['Trang Chủ', 'Cửa Hàng', 'Tin Tức / Blog', 'Về Chúng Tôi'].map((item, i) => (
                        <a key={item} href="#" className={i === 0 ? 'active' : ''}>{item}</a>
                    ))}
                </div>
            </nav>

            {/* BANNER */}
            <div className="banner">
                <div className="container">
                    <h1>🎮 Gaming Gear <span>Chính Hãng</span></h1>
                    <p>Chuột gaming • Bàn phím cơ • Tai nghe • Lót chuột LED</p>
                    <a href="#" className="btn-banner me-3">🛒 Mua Ngay</a>
                    <a href="#" style={{ color: '#fff', textDecoration: 'none', border: '2px solid #fff', padding: '12px 35px', borderRadius: '25px', fontWeight: '700' }}>📖 Xem Thêm</a>
                </div>
            </div>

            {/* DANH MỤC TABS */}
            <div className="category-tabs">
                <div className="container">
                    <button className={`tab-btn ${activeCategory === null ? 'active' : ''}`}
                        onClick={() => setActiveCategory(null)}>
                        🖥️ Tất cả sản phẩm
                    </button>
                    {categories.map(cat => (
                        <button key={cat.id}
                            className={`tab-btn ${activeCategory === cat.id ? 'active' : ''}`}
                            onClick={() => setActiveCategory(cat.id)}>
                            {cat.name}
                        </button>
                    ))}
                </div>
            </div>

            {/* SẢN PHẨM */}
            <div className="container mt-5">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h2 className="section-title mb-0">
                        ⚡ SẢN PHẨM NỔI BẬT
                    </h2>
                    <span className="text-muted">Hiển thị {filteredProducts.length} sản phẩm</span>
                </div>
                <div className="row g-4">
                    {filteredProducts.length === 0 ? (
                        <p className="text-muted col-12">Chưa có sản phẩm nào.</p>
                    ) : filteredProducts.map(item => (
                        <div className="col-lg-3 col-md-6 col-sm-12" key={item.id}>
                            <div className="card product-card shadow-sm h-100" style={{ position: 'relative' }}>
                                {item.stockQuantity > 50 && (
                                    <span style={{ position: 'absolute', top: '10px', left: '10px', background: '#00d4ff', color: '#1a1a2e', padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '700', zIndex: 1 }}>Bán chạy</span>
                                )}
                                {item.imageUrl ? (
                                    <img src={`https://localhost:7046${item.imageUrl}`} alt={item.name}
                                        className="card-img-top" style={{ height: '200px', objectFit: 'cover' }} />
                                ) : (
                                    <div style={{ height: '200px', background: '#e8f0fe', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>🖥️</div>
                                )}
                                <div className="card-body d-flex flex-column">
                                    <h6 className="card-title font-weight-bold" style={{ overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>{item.name}</h6>
                                    <p className="product-price">
                                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price)}
                                    </p>
                                    <p className="text-muted small">Tồn kho: {item.stockQuantity}</p>
                                    <div className="mt-auto d-flex gap-2">
                                        <button className="btn-detail">👁 Chi tiết</button>
                                        <button className="btn-detail" style={{ background: '#1a1a2e', color: '#fff', borderColor: '#1a1a2e' }}>🛒 Mua</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* TIN TỨC */}
            <div style={{ background: '#f8f9fa', padding: '60px 0', marginTop: '40px' }}>
                <div className="container">
                    <div className="text-center mb-5">
                        <h2 className="section-title d-inline-block">📰 Tin Tức Công Nghệ</h2>
                        <p className="text-muted">Cập nhật những tin tức và hướng dẫn công nghệ mới nhất</p>
                    </div>
                    <div className="row g-4">
                        {posts.length === 0 ? (
                            <p className="text-muted col-12">Chưa có bài viết nào.</p>
                        ) : posts.slice(0, 3).map(post => (
                            <div className="col-md-4 mb-4" key={post.id}>
                                <div className="card shadow-sm h-100" style={{ borderRadius: '12px', overflow: 'hidden' }}>
                                    {post.imageUrl ? (
                                        <img src={`https://localhost:7046${post.imageUrl}`} alt={post.title}
                                            className="card-img-top" style={{ height: '180px', objectFit: 'cover' }} />
                                    ) : (
                                        <div style={{ height: '180px', background: '#e8f0fe', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>📰</div>
                                    )}
                                    <div className="card-body">
                                        <p className="text-muted small mb-1">📅 {new Date(post.createdDate).toLocaleDateString('vi-VN')}</p>
                                        <h5 className="card-title font-weight-bold" style={{ color: '#00d4ff', fontSize: '15px' }}>{post.title}</h5>
                                        <p className="text-muted small" style={{ overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                                            {post.shortDescription || 'Khám phá bí quyết lựa chọn thiết bị công nghệ phù hợp...'}
                                        </p>
                                        <a href="#" style={{ color: '#00d4ff', fontWeight: '600', fontSize: '13px', textDecoration: 'none' }}>Đọc bài viết →</a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* FOOTER */}
            <footer className="main-footer">
                <div className="container">
                    <div className="row">
                        <div className="col-md-4">
                            <div className="footer-logo">💻 Anh<span>Tech</span>.Store</div>
                            <p style={{ fontSize: '13px', lineHeight: '1.8' }}>Hệ thống cung cấp thiết bị công nghệ và gaming gear chính hãng.</p>
                        </div>
                        <div className="col-md-4">
                            <p className="footer-title">CHÍNH SÁCH</p>
                            <ul className="footer-links">
                                {['Chính sách giao hàng', 'Chính sách đổi trả', 'Bảo mật thông tin'].map(item => (
                                    <li key={item}><a href="#">{item}</a></li>
                                ))}
                            </ul>
                        </div>
                        <div className="col-md-4">
                            <p className="footer-title">LIÊN HỆ</p>
                            <p style={{ fontSize: '13px', lineHeight: '2' }}>
                                📍 TP. Hồ Chí Minh<br />
                                📞 Hotline: 0909.xxx.xxx<br />
                                ✉ support@anhtech.store
                            </p>
                        </div>
                    </div>
                    <div className="footer-bottom">© 2026 AnhTech Store. All Rights Reserved.</div>
                </div>
            </footer>
        </div>
    );
};

export default HomePage;