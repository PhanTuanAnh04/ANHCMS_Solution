import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import productService from '../services/productService';

const ProductList = ({ activeTab, onCartUpdate }) => {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const data = await productService.getAllProducts();
                setProducts(data);
            } catch (error) {
                console.error("Lỗi khi tải danh sách sản phẩm:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const filteredProducts = products.filter(item => {
        if (!activeTab || activeTab === 'all') return true;
        const name = item.name.toLowerCase();
        if (activeTab === 'banphim') return name.includes('bàn phím') || name.includes('ban phim') || name.includes('keyboard');
        if (activeTab === 'chuot') return name.includes('chuột') || name.includes('chuot') || name.includes('mouse');
        if (activeTab === 'tainghe') return name.includes('tai nghe') || name.includes('headphone') || name.includes('earphone');
        if (activeTab === 'manhinh') return name.includes('màn hình') || name.includes('man hinh') || name.includes('monitor');
        return true;
    });

    const addToCart = (item) => {
        if (item.stockQuantity <= 0) {
            alert('❌ Sản phẩm đã hết hàng!');
            return;
        }
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const existing = cart.find(c => c.id === item.id);
        if (existing) {
            if (existing.quantity >= item.stockQuantity) {
                alert('❌ Số lượng sản phẩm trong kho không đủ!');
                return;
            }
            existing.quantity = existing.quantity + 1;
        } else {
            cart.push({ ...item, quantity: 1 });
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        onCartUpdate && onCartUpdate();
        alert('✅ Đã thêm vào giỏ hàng!');
    };

    const buyNow = (item) => {
        if (item.stockQuantity <= 0) {
            alert('❌ Sản phẩm đã hết hàng!');
            return;
        }
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const existing = cart.find(c => c.id === item.id);
        if (existing) {
            if (existing.quantity >= item.stockQuantity) {
                alert('❌ Số lượng sản phẩm trong kho không đủ!');
                return;
            }
            existing.quantity = existing.quantity + 1;
        } else {
            cart.push({ ...item, quantity: 1 });
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        onCartUpdate && onCartUpdate();
        navigate('/thanh-toan');
    };

    if (loading) {
        return <div className="text-center my-4">Đang tải sản phẩm...</div>;
    }

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="text-muted small">Hiển thị {filteredProducts.length} sản phẩm</span>
            </div>
            <div className="row">
                {filteredProducts.length === 0 ? (
                    <div className="col-12 text-center py-4">
                        <p className="text-muted">Không có sản phẩm nào trong danh mục này.</p>
                    </div>
                ) : (
                    filteredProducts.map((item) => (
                        <div className="col-6 col-md-3 mb-4" key={item.id}>
                            <div className="card h-100 shadow-sm" style={{ borderRadius: '10px', overflow: 'hidden', border: '1px solid #eee' }}>
                                <div style={{ position: 'relative', cursor: 'pointer' }} onClick={() => navigate(`/san-pham/${item.id}`)}>
                                    {item.imageUrl && (
                                        <img
                                            src={`https://localhost:7046${item.imageUrl}`}
                                            alt={item.name}
                                            className="card-img-top"
                                            style={{ height: '180px', objectFit: 'cover' }}
                                        />
                                    )}
                                    <span style={{
                                        position: 'absolute', top: '8px', left: '8px',
                                        background: item.stockQuantity <= 0 ? '#aaa' : '#ff4757',
                                        color: '#fff', fontSize: '10px', padding: '2px 8px',
                                        borderRadius: '10px', fontWeight: 700
                                    }}>
                                        {item.stockQuantity <= 0 ? 'Hết hàng' : 'Bán chạy'}
                                    </span>
                                </div>
                                <div className="card-body p-2">
                                    <h6 className="card-title" style={{ fontSize: '13px', fontWeight: 700, color: '#1a1a2e', height: '40px', overflow: 'hidden' }}>
                                        {item.name}
                                    </h6>
                                    <p style={{ color: '#ff4757', fontWeight: 800, fontSize: '14px', marginBottom: '4px' }}>
                                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price)}
                                    </p>
                                    <p className="text-muted" style={{ fontSize: '11px', marginBottom: '8px' }}>
                                        {item.stockQuantity <= 0 ? '❌ Hết hàng' : `Còn ${item.stockQuantity} sản phẩm`}
                                    </p>
                                </div>
                                <div className="card-footer bg-white border-0 p-2">
                                    <div className="d-flex gap-2">
                                        <button className="btn btn-sm flex-fill"
                                            onClick={() => addToCart(item)}
                                            disabled={item.stockQuantity <= 0}
                                            style={{ border: '2px solid #00d4ff', color: '#00d4ff', borderRadius: '20px', fontSize: '12px', fontWeight: 600 }}>
                                            🛒 Giỏ hàng
                                        </button>
                                        <button className="btn btn-sm flex-fill"
                                            onClick={() => buyNow(item)}
                                            disabled={item.stockQuantity <= 0}
                                            style={{ background: item.stockQuantity <= 0 ? '#ccc' : '#00d4ff', color: '#1a1a2e', borderRadius: '20px', fontSize: '12px', fontWeight: 700, border: 'none' }}>
                                            ⚡ Mua ngay
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default ProductList;