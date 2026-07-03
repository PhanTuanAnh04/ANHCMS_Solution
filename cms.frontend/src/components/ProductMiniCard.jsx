import React from 'react';

function ProductMiniCard({ item, onCartUpdate }) {
    const [hovered, setHovered] = React.useState(false);
    return (
        <div className="col-md-4 mb-4">
            <div className="card shadow-sm h-100"
                style={{ borderRadius: '10px', overflow: 'hidden', cursor: 'pointer' }}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}>
                <div style={{ position: 'relative' }}>
                    {item.imageUrl && (
                        <img src={`https://localhost:7046${item.imageUrl}`}
                            alt={item.name}
                            onClick={() => window.location.href = `/san-pham/${item.id}`}
                            style={{ height: '180px', objectFit: 'cover', width: '100%' }} />
                    )}
                    {hovered && (
                        <div style={{
                            position: 'absolute', bottom: 0, left: 0, right: 0,
                            background: 'rgba(0,0,0,0.6)', padding: '10px',
                            display: 'flex', gap: '8px', justifyContent: 'center'
                        }}>
                            <button className="btn btn-sm"
                                onClick={() => {
                                    if (item.stockQuantity <= 0) { alert('❌ Hết hàng!'); return; }
                                    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
                                    const existing = cart.find(c => c.id === item.id);
                                    if (existing) existing.quantity = existing.quantity + 1;
                                    else cart.push({ ...item, quantity: 1 });
                                    localStorage.setItem('cart', JSON.stringify(cart));
                                    onCartUpdate && onCartUpdate();
                                    alert('✅ Đã thêm vào giỏ hàng!');
                                }}
                                style={{ background: '#fff', color: '#1a1a2e', borderRadius: '20px', fontSize: '12px', fontWeight: 700 }}>
                                🛒 Giỏ hàng
                            </button>
                            <button className="btn btn-sm"
                                onClick={() => {
                                    if (item.stockQuantity <= 0) { alert('❌ Hết hàng!'); return; }
                                    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
                                    const existing = cart.find(c => c.id === item.id);
                                    if (existing) existing.quantity = existing.quantity + 1;
                                    else cart.push({ ...item, quantity: 1 });
                                    localStorage.setItem('cart', JSON.stringify(cart));
                                    onCartUpdate && onCartUpdate();
                                    window.location.href = '/thanh-toan';
                                }}
                                style={{ background: '#00d4ff', color: '#1a1a2e', borderRadius: '20px', fontSize: '12px', fontWeight: 700, border: 'none' }}>
                                ⚡ Mua ngay
                            </button>
                        </div>
                    )}
                </div>
                <div className="card-body p-3" onClick={() => window.location.href = `/san-pham/${item.id}`}>
                    <h6 style={{ fontWeight: 700, fontSize: '13px' }}>{item.name}</h6>
                    <p style={{ color: '#ff4757', fontWeight: 800 }}>
                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price)}
                    </p>
                    <p style={{ fontSize: '12px', color: item.stockQuantity <= 0 ? '#ff4757' : '#2ed573', fontWeight: 700 }}>
                        {item.stockQuantity <= 0 ? '❌ Hết hàng' : `✅ Còn ${item.stockQuantity} sản phẩm`}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default ProductMiniCard;