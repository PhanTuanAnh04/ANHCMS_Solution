
import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import CategoryProductList from './components/CategoryProductList';
import ProductList from './components/ProductList';
import PostList from './components/PostList';
import BlogCategoryList from './components/BlogCategoryList';
import './App.css';
import NewProducts from './components/NewProducts';

function HomePage({ onCartUpdate }) {
    const [activeTab, setActiveTab] = React.useState('all');
    const [newProducts, setNewProducts] = React.useState([]);
    const [hotProducts, setHotProducts] = React.useState([]);

    React.useEffect(() => {
        fetch('https://localhost:7046/api/products')
            .then(res => res.json())
            .then(data => {
                // 3 sản phẩm mới nhất (id cao nhất)
                const newest = [...data].sort((a, b) => b.id - a.id).slice(0, 3);
                setNewProducts(newest);
                // 3 sản phẩm bán chạy (tồn kho thấp nhất = bán nhiều nhất)
                const hot = [...data].sort((a, b) => a.stockQuantity - b.stockQuantity).slice(0, 3);
                setHotProducts(hot);
            });
    }, []);

    const ProductMiniCard = ({ item }) => {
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
    };

    return (
        <div>
            <div className="category-tabs">
                <div className="container">
                    <button className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`} onClick={() => setActiveTab('all')}>🎮 Tất cả sản phẩm</button>
                    <button className={`tab-btn ${activeTab === 'banphim' ? 'active' : ''}`} onClick={() => setActiveTab('banphim')}>⌨️ Bàn phím cơ</button>
                    <button className={`tab-btn ${activeTab === 'chuot' ? 'active' : ''}`} onClick={() => setActiveTab('chuot')}>🖱️ Chuột gaming</button>
                    <button className={`tab-btn ${activeTab === 'tainghe' ? 'active' : ''}`} onClick={() => setActiveTab('tainghe')}>🎧 Tai nghe</button>
                    <button className={`tab-btn ${activeTab === 'manhinh' ? 'active' : ''}`} onClick={() => setActiveTab('manhinh')}>🖥️ Màn hình</button>
                </div>
            </div>
            <div className="py-5" style={{ background: '#f5f5f5' }}>
                <div className="container">

                    {/* Sản phẩm mới nhất */}
                    <h2 className="section-title">🆕 Sản Phẩm Mới Nhất</h2>
                    <div className="row mb-5">
                        {newProducts.map(item => <ProductMiniCard key={item.id} item={item} />)}
                    </div>

                    {/* Sản phẩm bán chạy */}
                    <h2 className="section-title">🔥 Sản Phẩm Hot / Bán Chạy</h2>
                    <div className="row mb-5">
                        {hotProducts.map(item => <ProductMiniCard key={item.id} item={item} />)}
                    </div>

                    {/* Tất cả sản phẩm */}
                    <h2 className="section-title">Sản phẩm nổi bật</h2>
                    <ProductList activeTab={activeTab} onCartUpdate={onCartUpdate} />

                    <div className="mt-5">
                        <h2 className="section-title">Xu hướng Gaming</h2>
                        <PostList />
                    </div>
                </div>
            </div>
        </div>
    );
}
function CuaHangPage() {
    return (
        <div className="py-5" style={{ background: '#f5f5f5' }}>
            <div className="container">
                <h2 className="section-title">Cửa Hàng</h2>
                <ProductList />
            </div>
        </div>
    );
}

function TinTucPage() {
    return (
        <div className="py-5" style={{ background: '#f5f5f5' }}>
            <div className="container">
                <h2 className="section-title">Tin Tức / Blog</h2>
                <PostList />
            </div>
        </div>
    );
}

function VeChungToiPage() {
    return (
        <div className="py-5">
            <div className="container">
                <h2 className="section-title">Về Chúng Tôi</h2>
                <div className="card p-4">
                    <p>🎮 <strong>ANHTECH Store</strong> — Hệ thống bán lẻ thiết bị gaming hàng đầu Việt Nam.</p>
                    <p>Chúng tôi cung cấp chuột gaming, bàn phím cơ, tai nghe, lót chuột LED chính hãng.</p>
                    <p>📍 TP. Hồ Chí Minh | 📞 0901.34.7722 | ✉ support@anhtech.vn</p>
                </div>
            </div>
        </div>
    );
}

function DangNhapPage() {
    const [form, setForm] = React.useState({ email: '', password: '' });
    const [message, setMessage] = React.useState('');

    const handleSubmit = async () => {
        try {
            const response = await fetch('https://localhost:7046/api/Customers/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            });
            const data = await response.json();
            if (response.ok) {
                localStorage.setItem('user', JSON.stringify({ fullName: data.fullName, email: data.email, phone: data.phone || '', address: data.address || '' }));
                setMessage('✅ Đăng nhập thành công! Xin chào ' + data.fullName);
                setTimeout(() => window.location.href = '/', 2000);
            }
            else {
                setMessage('❌ ' + data.message);
            }
        } catch (err) {
            setMessage('❌ Lỗi kết nối server!');
        }
    };

    return (
        <div className="py-5" style={{ background: '#f5f5f5' }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-5">
                        <div className="card p-4 shadow">
                            <h3 className="section-title">Đăng Nhập</h3>
                            {message && <div className="alert alert-info">{message}</div>}
                            <div className="form-group mb-3">
                                <label>Email</label>
                                <input type="email" className="form-control" placeholder="Nhập email..."
                                    value={form.email}
                                    onChange={e => setForm({ ...form, email: e.target.value })} />
                            </div>
                            <div className="form-group mb-3">
                                <label>Mật khẩu</label>
                                <input type="password" className="form-control" placeholder="Nhập mật khẩu..."
                                    value={form.password}
                                    onChange={e => setForm({ ...form, password: e.target.value })} />
                            </div>
                            <button className="btn btn-block" onClick={handleSubmit}
                                style={{ background: '#00d4ff', color: '#1a1a2e', fontWeight: 700 }}>
                                Đăng Nhập
                            </button>
                            <div className="text-center mt-3">
                                <Link to="/dang-ky" style={{ color: '#00d4ff' }}>Chưa có tài khoản? Đăng ký ngay</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function DangKyPage() {
    const [form, setForm] = React.useState({ fullName: '', email: '', password: '', phone: '', address: '' });
    const [message, setMessage] = React.useState('');

    const handleSubmit = async () => {
        try {
            const response = await fetch('https://localhost:7046/api/Customers/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            });
            const data = await response.json();
            if (response.ok) {
                setMessage('✅ Đăng ký thành công! Chuyển đến đăng nhập...');
                setTimeout(() => window.location.href = '/dang-nhap', 2000);
            } else {
                setMessage('❌ ' + data.message);
            }
        } catch (err) {
            setMessage('❌ Lỗi kết nối server!');
        }
    };

    return (
        <div className="py-5" style={{ background: '#f5f5f5' }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-5">
                        <div className="card p-4 shadow">
                            <h3 className="section-title">Đăng Ký</h3>
                            {message && <div className="alert alert-info">{message}</div>}
                            <div className="form-group mb-3">
                                <label>Họ tên</label>
                                <input type="text" className="form-control" placeholder="Nhập họ tên..."
                                    value={form.fullName}
                                    onChange={e => setForm({ ...form, fullName: e.target.value })} />
                            </div>
                            <div className="form-group mb-3">
                                <label>Email</label>
                                <input type="email" className="form-control" placeholder="Nhập email..."
                                    value={form.email}
                                    onChange={e => setForm({ ...form, email: e.target.value })} />
                            </div>
                            <div className="form-group mb-3">
                                <label>Mật khẩu</label>
                                <input type="password" className="form-control" placeholder="Nhập mật khẩu..."
                                    value={form.password}
                                    onChange={e => setForm({ ...form, password: e.target.value })} />
                            </div>
                            <div className="form-group mb-3">
                                <label>Số điện thoại</label>
                                <input type="text" className="form-control" placeholder="Nhập số điện thoại..."
                                    value={form.phone}
                                    onChange={e => setForm({ ...form, phone: e.target.value })} />
                            </div>
                            <div className="form-group mb-3">
                                <label>Địa chỉ</label>
                                <input type="text" className="form-control" placeholder="Nhập địa chỉ..."
                                    value={form.address}
                                    onChange={e => setForm({ ...form, address: e.target.value })} />
                            </div>
                            <button className="btn btn-block" onClick={handleSubmit}
                                style={{ background: '#00d4ff', color: '#1a1a2e', fontWeight: 700 }}>
                                Đăng Ký
                            </button>
                            <div className="text-center mt-3">
                                <Link to="/dang-nhap" style={{ color: '#00d4ff' }}>Đã có tài khoản? Đăng nhập</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
function ProductDetailPage() {
    const productId = window.location.pathname.split('/').pop();
    const [product, setProduct] = React.useState(null);
    const [quantity, setQuantity] = React.useState(1);

    React.useEffect(() => {
        fetch(`https://localhost:7046/api/products/${productId}`)
            .then(res => res.json())
            .then(data => setProduct(data));
    }, [productId]);

    if (!product) return <div className="text-center py-5">Đang tải...</div>;

    const addToCart = () => {
        if (product.stockQuantity <= 0) { alert('❌ Sản phẩm đã hết hàng!'); return; }
        if (quantity > product.stockQuantity) { alert('❌ Số lượng sản phẩm trong kho không đủ!'); return; }
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const existing = cart.find(c => c.id === product.id);
        if (existing) {
            if (existing.quantity + quantity > product.stockQuantity) { alert('❌ Số lượng sản phẩm trong kho không đủ!'); return; }
            existing.quantity = existing.quantity + quantity;
        } else {
            cart.push({ ...product, quantity: quantity });
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        alert('✅ Đã thêm vào giỏ hàng!');
    };

    const buyNow = () => {
        if (product.stockQuantity <= 0) { alert('❌ Sản phẩm đã hết hàng!'); return; }
        if (quantity > product.stockQuantity) { alert('❌ Số lượng sản phẩm trong kho không đủ!'); return; }
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const existing = cart.find(c => c.id === product.id);
        if (existing) {
            existing.quantity = existing.quantity + quantity;
        } else {
            cart.push({ ...product, quantity: quantity });
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        window.location.href = '/thanh-toan';
    };

    return (
        <div className="py-5" style={{ background: '#f5f5f5' }}>
            <div className="container">
                <div className="row">
                    <div className="col-md-5">
                        {product.imageUrl && (
                            <img src={`https://localhost:7046${product.imageUrl}`}
                                alt={product.name}
                                className="img-fluid rounded shadow" />
                        )}
                    </div>
                    <div className="col-md-7">
                        <h2 className="section-title">{product.name}</h2>
                        <p className="text-danger" style={{ fontSize: '24px', fontWeight: 800 }}>
                            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
                        </p>
                        <p style={{ fontWeight: 700, color: product.stockQuantity <= 0 ? '#ff4757' : '#2ed573', fontSize: '15px' }}>
                            {product.stockQuantity <= 0 ? '❌ Hết hàng' : `✅ Còn ${product.stockQuantity} sản phẩm`}
                        </p>
                        <p>{product.description}</p>
                        {product.stockQuantity > 0 && (
                            <div className="d-flex align-items-center gap-3 mb-4">
                                <span style={{ fontWeight: 700 }}>Số lượng:</span>
                                <button className="btn btn-sm"
                                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                    style={{ border: '1px solid #ccc', borderRadius: '50%', width: '32px', height: '32px', padding: 0, fontWeight: 700 }}>
                                    −
                                </button>
                                <span style={{ fontWeight: 700, fontSize: '16px', minWidth: '30px', textAlign: 'center' }}>{quantity}</span>
                                <button className="btn btn-sm"
                                    onClick={() => setQuantity(q => Math.min(product.stockQuantity, q + 1))}
                                    style={{ border: '1px solid #ccc', borderRadius: '50%', width: '32px', height: '32px', padding: 0, fontWeight: 700 }}>
                                    +
                                </button>
                            </div>
                        )}
                        <div className="d-flex gap-3 mt-2">
                            <button className="btn btn-lg"
                                onClick={addToCart}
                                disabled={product.stockQuantity <= 0}
                                style={{ border: '2px solid #00d4ff', color: '#00d4ff', fontWeight: 700, borderRadius: '25px', padding: '10px 30px' }}>
                                🛒 Giỏ hàng
                            </button>
                            <button className="btn btn-lg"
                                onClick={buyNow}
                                disabled={product.stockQuantity <= 0}
                                style={{ background: product.stockQuantity <= 0 ? '#ccc' : '#00d4ff', color: '#1a1a2e', fontWeight: 700, borderRadius: '25px', padding: '10px 30px' }}>
                                ⚡ Mua ngay
                            </button>
                            <button className="btn btn-lg"
                                onClick={() => window.history.back()}
                                style={{ border: '2px solid #1a1a2e', color: '#1a1a2e', borderRadius: '25px', padding: '10px 30px' }}>
                                ← Quay lại
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function DatHangPage() {
    const productId = window.location.pathname.split('/').pop();
    const [product, setProduct] = React.useState(null);
    const [form, setForm] = React.useState({ fullName: '', phone: '', address: '', quantity: 1 });
    const [message, setMessage] = React.useState('');

    const handleOrder = async () => {
        if (!form.fullName || !form.phone || !form.address) {
            setMessage('❌ Vui lòng điền đầy đủ thông tin!');
            return;
        }
        try {
            const orderRes = await fetch('https://localhost:7046/api/Orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    customerName: form.fullName,
                    phone: form.phone,
                    address: form.address,
                    items: [{
                        productId: parseInt(productId),
                        quantity: parseInt(form.quantity),
                        unitPrice: product.price
                    }]
                })
            });
            if (orderRes.ok) {
                setMessage('✅ Đặt hàng thành công! Chúng tôi sẽ liên hệ sớm.');
            } else {
                setMessage('❌ Đặt hàng thất bại, thử lại!');
            }
        } catch (err) {
            setMessage('❌ Lỗi kết nối server!');
        }
    };

    React.useEffect(() => {
        fetch(`https://localhost:7046/api/products/${productId}`)
            .then(res => res.json())
            .then(data => setProduct(data));
    }, [productId]);

    if (!product) return <div className="text-center py-5">Đang tải...</div>;

    return (
        <div className="py-5" style={{ background: '#f5f5f5' }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-6">
                        <div className="card p-4 shadow">
                            <h3 className="section-title">Đặt Hàng</h3>
                            <div className="d-flex align-items-center mb-4 p-3" style={{ background: '#f8f9ff', borderRadius: '10px' }}>
                                {product.imageUrl && <img src={`https://localhost:7046${product.imageUrl}`} alt={product.name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px', marginRight: '15px' }} />}
                                <div>
                                    <h6 style={{ fontWeight: 700 }}>{product.name}</h6>
                                    <p className="text-danger mb-0" style={{ fontWeight: 800 }}>
                                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
                                    </p>
                                </div>
                            </div>
                            {message && (
                                <div className={`alert ${message.includes('✅') ? 'alert-success' : 'alert-danger'}`}>
                                    {message}
                                </div>
                            )}
                            <div className="form-group mb-3">
                                <label>Họ tên</label>
                                <input type="text" className="form-control" placeholder="Nhập họ tên..."
                                    value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })} />
                            </div>
                            <div className="form-group mb-3">
                                <label>Số điện thoại</label>
                                <input type="text" className="form-control" placeholder="Nhập số điện thoại..."
                                    value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                            </div>
                            <div className="form-group mb-3">
                                <label>Địa chỉ giao hàng</label>
                                <input type="text" className="form-control" placeholder="Nhập địa chỉ..."
                                    value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
                            </div>
                            <div className="form-group mb-3">
                                <label>Số lượng</label>
                                <input type="number" className="form-control" min="1"
                                    value={form.quantity} onChange={e => setForm({ ...form, quantity: e.target.value })} />
                            </div>
                            {!message.includes('✅') ? (
                                <button className="btn btn-block"
                                    style={{ background: '#00d4ff', color: '#1a1a2e', fontWeight: 700, borderRadius: '25px' }}
                                    onClick={handleOrder}>
                                    ✅ Xác nhận đặt hàng
                                </button>
                            ) : (
                                <div className="d-flex gap-2 mt-3">
                                    <button className="btn btn-block"
                                        onClick={() => window.location.href = '/'}
                                        style={{ background: '#1a1a2e', color: '#fff', fontWeight: 700, borderRadius: '25px' }}>
                                        🏠 Về trang chủ
                                    </button>
                                    <button className="btn btn-block"
                                        onClick={() => window.history.back()}
                                        style={{ border: '2px solid #1a1a2e', color: '#1a1a2e', fontWeight: 700, borderRadius: '25px' }}>
                                        ← Tiếp tục mua
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function TimKiemPage() {
    const keyword = new URLSearchParams(window.location.search).get('q') || '';
    const [products, setProducts] = React.useState([]);
    const navigate = window.location.href;

    React.useEffect(() => {
        fetch('https://localhost:7046/api/products')
            .then(res => res.json())
            .then(data => {
                const filtered = data.filter(p =>
                    p.name.toLowerCase().includes(keyword.toLowerCase())
                );
                setProducts(filtered);
            });
    }, [keyword]);

    return (
        <div className="py-5" style={{ background: '#f5f5f5' }}>
            <div className="container">
                <h2 className="section-title">Kết quả tìm kiếm: "{keyword}"</h2>
                <p className="text-muted mb-4">Tìm thấy {products.length} sản phẩm</p>
                <div className="row">
                    {products.length === 0 ? (
                        <div className="col-12 text-center py-4">
                            <p className="text-muted">Không tìm thấy sản phẩm nào!</p>
                            <button className="btn mt-3" onClick={() => window.location.href = '/'}
                                style={{ background: '#00d4ff', color: '#1a1a2e', borderRadius: '25px', fontWeight: 700 }}>
                                ← Về trang chủ
                            </button>
                        </div>
                    ) : (
                        products.map(item => (
                            <div className="col-6 col-md-3 mb-4" key={item.id}>
                                <div className="card h-100 shadow-sm" style={{ borderRadius: '10px', overflow: 'hidden' }}>
                                    {item.imageUrl && (
                                        <img src={`https://localhost:7046${item.imageUrl}`}
                                            alt={item.name}
                                            className="card-img-top"
                                            style={{ height: '180px', objectFit: 'cover' }} />
                                    )}
                                    <div className="card-body p-2">
                                        <h6 style={{ fontSize: '13px', fontWeight: 700, color: '#1a1a2e' }}>{item.name}</h6>
                                        <p style={{ color: '#ff4757', fontWeight: 800 }}>
                                            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price)}
                                        </p>
                                    </div>
                                    <div className="card-footer bg-white border-0 p-2">
                                        <div className="d-flex gap-2">
                                            <button className="btn btn-sm flex-fill"
                                                onClick={() => window.location.href = `/san-pham/${item.id}`}
                                                style={{ border: '2px solid #00d4ff', color: '#00d4ff', borderRadius: '20px', fontSize: '12px' }}>
                                                👁 Chi tiết
                                            </button>
                                            <button className="btn btn-sm flex-fill"
                                                onClick={() => window.location.href = `/dat-hang/${item.id}`}
                                                style={{ background: '#00d4ff', color: '#1a1a2e', borderRadius: '20px', fontSize: '12px', border: 'none' }}>
                                                🛒 Mua ngay
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

function GioHangPage() {
    const [cart, setCart] = React.useState([]);

    React.useEffect(() => {
        const saved = JSON.parse(localStorage.getItem('cart') || '[]');
        setCart(saved);
    }, []);

    const removeItem = (id) => {
        const newCart = cart.filter(item => item.id !== id);
        setCart(newCart);
        localStorage.setItem('cart', JSON.stringify(newCart));
    };

    const updateQuantity = (id, delta) => {
        const newCart = cart.map(item => {
            if (item.id === id) {
                const newQty = item.quantity + delta;
                if (newQty < 1) return item;
                if (newQty > item.stockQuantity) {
                    alert('❌ Số lượng sản phẩm trong kho không đủ!');
                    return item;
                }
                return { ...item, quantity: newQty };
            }
            return item;
        });
        setCart(newCart);
        localStorage.setItem('cart', JSON.stringify(newCart));
    };

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <div className="py-5" style={{ background: '#f5f5f5' }}>
            <div className="container">
                <h2 className="section-title">🛒 Giỏ Hàng</h2>
                {cart.length === 0 ? (
                    <div className="text-center py-5">
                        <p className="text-muted">Giỏ hàng trống!</p>
                        <button className="btn mt-3" onClick={() => window.location.href = '/'}
                            style={{ background: '#00d4ff', color: '#1a1a2e', borderRadius: '25px', fontWeight: 700, padding: '10px 30px' }}>
                            🛍 Tiếp tục mua sắm
                        </button>
                    </div>
                ) : (
                    <div className="row">
                        <div className="col-md-8">
                            {cart.map(item => (
                                <div key={item.id} className="card mb-3 p-3 shadow-sm">
                                    <div className="d-flex align-items-center">
                                        {item.imageUrl && (
                                            <img src={`https://localhost:7046${item.imageUrl}`}
                                                alt={item.name}
                                                style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px', marginRight: '15px' }} />
                                        )}
                                        <div className="flex-fill">
                                            <h6 style={{ fontWeight: 700 }}>{item.name}</h6>
                                            <p style={{ color: '#ff4757', fontWeight: 800 }}>
                                                {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price)}
                                            </p>
                                            <div className="d-flex align-items-center gap-2 mt-1">
                                                <button className="btn btn-sm"
                                                    onClick={() => updateQuantity(item.id, -1)}
                                                    style={{ border: '1px solid #ccc', borderRadius: '50%', width: '28px', height: '28px', padding: 0, fontWeight: 700 }}>
                                                    −
                                                </button>
                                                <span style={{ fontWeight: 700, minWidth: '24px', textAlign: 'center' }}>{item.quantity}</span>
                                                <button className="btn btn-sm"
                                                    onClick={() => updateQuantity(item.id, 1)}
                                                    style={{ border: '1px solid #ccc', borderRadius: '50%', width: '28px', height: '28px', padding: 0, fontWeight: 700 }}>
                                                    +
                                                </button>
                                                <span className="text-muted small ml-2">Kho: {item.stockQuantity}</span>
                                            </div>
                                        </div>
                                        <div className="text-right ml-3">
                                            <p style={{ color: '#ff4757', fontWeight: 800, marginBottom: '8px' }}>
                                                {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price * item.quantity)}
                                            </p>
                                            <button className="btn btn-sm btn-danger" onClick={() => removeItem(item.id)}>
                                                🗑 Xóa
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="col-md-4">
                            <div className="card p-4 shadow">
                                <h5 style={{ fontWeight: 700 }}>Tổng đơn hàng</h5>
                                <hr />
                                <div className="d-flex justify-content-between mb-3">
                                    <span>Tổng tiền:</span>
                                    <span style={{ color: '#ff4757', fontWeight: 800 }}>
                                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(total)}
                                    </span>
                                </div>
                                <button className="btn btn-block mb-2"
                                    style={{ background: '#00d4ff', color: '#1a1a2e', fontWeight: 700, borderRadius: '25px' }}
                                    onClick={() => window.location.href = '/thanh-toan'}>
                                    💳 Thanh toán
                                </button>
                                <button className="btn btn-block"
                                    style={{ border: '2px solid #1a1a2e', color: '#1a1a2e', borderRadius: '25px' }}
                                    onClick={() => window.location.href = '/'}>
                                    ← Tiếp tục mua
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

function ThanhToanPage() {
    const [cart, setCart] = React.useState([]);
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    const [form, setForm] = React.useState({
        fullName: user ? user.fullName : '',
        phone: user ? user.phone || '' : '',
        address: user ? user.address || '' : '',
        note: ''
    });
    const [message, setMessage] = React.useState('');
    const [showEmailModal, setShowEmailModal] = React.useState(false);
    const [sentOrderInfo, setSentOrderInfo] = React.useState(null);

    React.useEffect(() => {
        const saved = JSON.parse(localStorage.getItem('cart') || '[]');
        setCart(saved);
    }, []);

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const handleOrder = async () => {
        if (!form.fullName || !form.phone || !form.address) {
            setMessage('❌ Vui lòng điền đầy đủ thông tin!');
            return;
        }
        try {
            // Tạo customer
            const cusRes = await fetch('https://localhost:7046/api/Customers/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    fullName: form.fullName,
                    email: form.phone + '@guest.com',
                    phone: form.phone,
                    address: form.address,
                    password: '123456'
                })
            });

            // Tạo order
            const orderRes = await fetch('https://localhost:7046/api/Orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    customerName: form.fullName,
                    phone: form.phone,
                    address: form.address,
                    note: form.note,
                    items: cart.map(item => ({
                        productId: item.id,
                        quantity: item.quantity,
                        unitPrice: item.price
                    }))
                })
            });

            setSentOrderInfo({ cart, total, form });
            localStorage.removeItem('cart');
            setMessage('✅ Đặt hàng thành công! Chúng tôi sẽ liên hệ sớm.');
            setShowEmailModal(true);
        } catch (err) {
            setSentOrderInfo({ cart, total, form });
            localStorage.removeItem('cart');
            setMessage('✅ Đặt hàng thành công! Chúng tôi sẽ liên hệ sớm.');
            setShowEmailModal(true);
        }
    };

    return (
        <div className="py-5" style={{ background: '#f5f5f5' }}>
            <div className="container">
                <h2 className="section-title">💳 Thanh Toán</h2>
                <div className="row">
                    <div className="col-md-7">
                        <div className="card p-4 shadow mb-4">
                            <h5 style={{ fontWeight: 700 }}>Thông tin giao hàng</h5>
                            <hr />
                            {message && <div className={`alert ${message.includes('✅') ? 'alert-success' : 'alert-danger'}`}>{message}</div>}
                            <div className="form-group mb-3">
                                <label>Họ tên *</label>
                                <input type="text" className="form-control" placeholder="Nhập họ tên..."
                                    value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })} />
                            </div>
                            <div className="form-group mb-3">
                                <label>Số điện thoại *</label>
                                <input type="text" className="form-control" placeholder="Nhập số điện thoại..."
                                    value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                            </div>
                            <div className="form-group mb-3">
                                <label>Địa chỉ giao hàng *</label>
                                <input type="text" className="form-control" placeholder="Nhập địa chỉ..."
                                    value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
                            </div>
                            <div className="form-group mb-3">
                                <label>Ghi chú</label>
                                <textarea className="form-control" placeholder="Ghi chú thêm..."
                                    value={form.note} onChange={e => setForm({ ...form, note: e.target.value })} />
                            </div>
                        </div>
                    </div>
                    <div className="col-md-5">
                        <div className="card p-4 shadow">
                            <h5 style={{ fontWeight: 700 }}>Đơn hàng của bạn</h5>
                            <hr />
                            {cart.map(item => (
                                <div key={item.id} className="d-flex justify-content-between mb-2">
                                    <span style={{ fontSize: '13px' }}>{item.name} x{item.quantity}</span>
                                    <span style={{ color: '#ff4757', fontWeight: 700, fontSize: '13px' }}>
                                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price * item.quantity)}
                                    </span>
                                </div>
                            ))}
                            <hr />
                            <div className="d-flex justify-content-between mb-4">
                                <strong>Tổng cộng:</strong>
                                <strong style={{ color: '#ff4757', fontSize: '18px' }}>
                                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(total)}
                                </strong>
                            </div>
                            {!message.includes('✅') ? (
                                <button className="btn btn-block"
                                    style={{ background: '#00d4ff', color: '#1a1a2e', fontWeight: 700, borderRadius: '25px', padding: '12px' }}
                                    onClick={handleOrder}>
                                    ✅ Xác nhận đặt hàng
                                </button>
                            ) : (
                                <div className="d-flex gap-2 mt-2">
                                    <button className="btn btn-block"
                                        onClick={() => window.location.href = '/'}
                                        style={{ background: '#1a1a2e', color: '#fff', fontWeight: 700, borderRadius: '25px' }}>
                                        🏠 Về trang chủ
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* POPUP GIẢ LẬP EMAIL ĐÃ GỬI */}
            {showEmailModal && sentOrderInfo && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.5)', zIndex: 9999,
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                    <div style={{
                        background: '#fff', borderRadius: '10px', width: '500px',
                        maxWidth: '90%', maxHeight: '85vh', overflow: 'hidden',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.3)'
                    }}>
                        <div style={{
                            background: '#1a1a2e', color: '#fff', padding: '14px 20px',
                            display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                        }}>
                            <span style={{ fontWeight: 700 }}>📧 Email đã được gửi</span>
                            <span onClick={() => setShowEmailModal(false)}
                                style={{ cursor: 'pointer', fontSize: '18px' }}>✖</span>
                        </div>

                        <div style={{ padding: '20px', overflowY: 'auto', maxHeight: 'calc(85vh - 55px)' }}>
                            <p style={{ marginBottom: '6px' }}><b>Từ:</b> ANHTECH Store &lt;noreply@anhtech.vn&gt;</p>
                            <p style={{ marginBottom: '6px' }}>
                                <b>Đến:</b> {sentOrderInfo.form.phone}@guest.com
                            </p>
                            <p style={{ marginBottom: '15px' }}>
                                <b>Tiêu đề:</b> Xác nhận đơn hàng - ANHTECH Store
                            </p>
                            <hr />
                            <div style={{ marginTop: '15px' }}>
                                <h5 style={{ fontWeight: 700 }}>Cảm ơn bạn đã đặt hàng tại ANHTECH Store!</h5>
                                <p>Xin chào <b>{sentOrderInfo.form.fullName}</b>,</p>
                                <p>Đơn hàng của bạn đã được ghi nhận với thông tin sau:</p>

                                <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
                                    <thead>
                                        <tr style={{ background: '#f5f5f5' }}>
                                            <th style={{ padding: '8px', border: '1px solid #ddd', textAlign: 'left' }}>Sản phẩm</th>
                                            <th style={{ padding: '8px', border: '1px solid #ddd' }}>SL</th>
                                            <th style={{ padding: '8px', border: '1px solid #ddd' }}>Thành tiền</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {sentOrderInfo.cart.map(item => (
                                            <tr key={item.id}>
                                                <td style={{ padding: '8px', border: '1px solid #ddd' }}>{item.name}</td>
                                                <td style={{ padding: '8px', border: '1px solid #ddd', textAlign: 'center' }}>{item.quantity}</td>
                                                <td style={{ padding: '8px', border: '1px solid #ddd', textAlign: 'right' }}>
                                                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price * item.quantity)}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>

                                <p style={{ marginTop: '15px', fontWeight: 700 }}>
                                    Tổng cộng: {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(sentOrderInfo.total)}
                                </p>
                                <p>Địa chỉ giao hàng: {sentOrderInfo.form.address}</p>
                                <p style={{ marginTop: '15px', color: '#666' }}>
                                    Chúng tôi sẽ liên hệ với bạn sớm để xác nhận giao hàng!
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

function PostDetailPage() {
    const postId = window.location.pathname.split('/').pop();
    const [post, setPost] = React.useState(null);

    React.useEffect(() => {
        fetch(`https://localhost:7046/api/Posts/${postId}`)
            .then(res => res.json())
            .then(data => setPost(data));
    }, [postId]);

    if (!post) return <div className="text-center py-5">Đang tải...</div>;

    return (
        <div className="py-5" style={{ background: '#f5f5f5' }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-8">
                        <div className="card p-4 shadow">
                            {post.imageUrl && (
                                <img src={`https://localhost:7046${post.imageUrl}`}
                                    alt={post.title}
                                    className="img-fluid rounded mb-4"
                                    style={{ width: '100%', height: '350px', objectFit: 'cover' }} />
                            )}
                            <p className="text-muted small">
                                📅 {new Date(post.createdDate).toLocaleDateString('vi-VN')}
                            </p>
                            <h2 style={{ fontWeight: 800, color: '#1a1a2e' }}>{post.title}</h2>
                            <hr />
                            <p style={{ lineHeight: '1.8', fontSize: '15px' }}>{post.content}</p>
                            <button className="btn mt-3"
                                onClick={() => window.history.back()}
                                style={{ border: '2px solid #1a1a2e', color: '#1a1a2e', borderRadius: '25px', padding: '8px 25px' }}>
                                ← Quay lại
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
function DonHangDetailPage() {
    const orderId = window.location.pathname.split('/').pop();
    const [order, setOrder] = React.useState(null);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        fetch(`https://localhost:7046/api/orders/${orderId}`)
            .then(res => res.json())
            .then(data => {
                setOrder(data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [orderId]);

    if (loading) return <div className="text-center py-5">Đang tải...</div>;
    if (!order) return (
        <div className="text-center py-5">
            <p className="text-muted">Không tìm thấy đơn hàng!</p>
            <button className="btn mt-3" onClick={() => window.location.href = '/don-hang'}
                style={{ background: '#00d4ff', color: '#1a1a2e', borderRadius: '25px', fontWeight: 700, padding: '10px 30px' }}>
                ← Về danh sách đơn hàng
            </button>
        </div>
    );

    const total = order.items?.reduce((sum, item) => sum + item.total, 0) || 0;

    return (
        <div className="py-5" style={{ background: '#f5f5f5' }}>
            <div className="container">
                <h2 className="section-title">📦 Chi Tiết Đơn Hàng #{order.id}</h2>
                <div className="card p-4 shadow mb-4">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                        <div>
                            <p className="mb-1">📅 {new Date(order.orderDate).toLocaleDateString('vi-VN')}</p>
                            <p className="mb-1">👤 {order.customerName}</p>
                            {order.notes && <p className="mb-1 text-muted">📝 {order.notes}</p>}
                        </div>
                        <span className={`badge ${order.status === 0 ? 'badge-warning' :
                            order.status === 1 ? 'badge-info' :
                                order.status === 2 ? 'badge-success' :
                                    'badge-danger'
                            } px-3 py-2`}>
                            {order.statusText}
                        </span>
                    </div>
                    <hr />
                    <h6 style={{ fontWeight: 700 }}>Sản phẩm</h6>
                    {order.items && order.items.map((item, idx) => (
                        <div key={idx} className="d-flex align-items-center mb-2 py-2" style={{ borderBottom: '1px solid #eee' }}>
                            {item.imageUrl && (
                                <img src={`https://localhost:7046${item.imageUrl}`}
                                    alt={item.productName}
                                    style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px', marginRight: '15px' }} />
                            )}
                            <div className="flex-fill">
                                <p className="mb-0" style={{ fontWeight: 600 }}>{item.productName}</p>
                                <p className="mb-0 text-muted small">
                                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.unitPrice)} x {item.quantity}
                                </p>
                            </div>
                            <span style={{ color: '#ff4757', fontWeight: 700 }}>
                                {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.total)}
                            </span>
                        </div>
                    ))}npm install
                    <div className="d-flex justify-content-between mt-3">
                        <strong>Tổng cộng:</strong>
                        <strong style={{ color: '#ff4757', fontSize: '18px' }}>
                            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(total)}
                        </strong>
                    </div>
                </div>
                <button className="btn"
                    onClick={() => window.location.href = '/don-hang'}
                    style={{ border: '2px solid #1a1a2e', color: '#1a1a2e', borderRadius: '25px', padding: '8px 25px' }}>
                    ← Quay lại danh sách
                </button>
            </div>
        </div>
    );
}
function DonHangCuaToiPage() {
    const [orders, setOrders] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        fetch('https://localhost:7046/api/orders')
            .then(res => res.json())
            .then(data => {
                setOrders(data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const handleCancel = async (id) => {
        if (!window.confirm('Bạn có chắc muốn hủy đơn hàng này không?')) return;
        try {
            await fetch(`https://localhost:7046/api/orders/${id}/cancel`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' }
            });
            setOrders(orders.map(o => o.id === id ? { ...o, status: 3, statusText: 'Đã hủy' } : o));
        } catch {
            alert('❌ Không thể hủy đơn hàng!');
        }
    };
    const handleDelete = async (id) => {
        if (!window.confirm('Bạn có chắc muốn xóa đơn hàng này không?')) return;
        try {
            await fetch(`https://localhost:7046/api/orders/${id}`, {
                method: 'DELETE'
            });
            setOrders(orders.filter(o => o.id !== id));
        } catch {
            alert('❌ Không thể xóa đơn hàng!');
        }
    };

    if (loading) return <div className="text-center py-5">Đang tải...</div>;

    return (
        <div className="py-5" style={{ background: '#f5f5f5' }}>
            <div className="container">
                <h2 className="section-title">📦 Đơn Hàng Của Tôi</h2>
                {orders.length === 0 ? (
                    <div className="text-center py-5">
                        <p className="text-muted">Chưa có đơn hàng nào!</p>
                        <button className="btn mt-3"
                            onClick={() => window.location.href = '/'}
                            style={{ background: '#00d4ff', color: '#1a1a2e', borderRadius: '25px', fontWeight: 700, padding: '10px 30px' }}>
                            🛍 Mua sắm ngay
                        </button>
                    </div>
                ) : (
                    <div>
                        {orders.map(order => (
                            <div key={order.id} className="card mb-3 shadow-sm p-4">
                                <div className="d-flex justify-content-between align-items-center">
                                    <div>
                                        <h6 style={{ fontWeight: 700 }}>Đơn hàng #{order.id}</h6>
                                        <p className="text-muted small mb-1">
                                            📅 {new Date(order.orderDate).toLocaleDateString('vi-VN')}
                                        </p>
                                        <p className="text-muted small mb-1">
                                            👤 {order.customerName}
                                        </p>
                                        <p className="mb-0">
                                            <span className={`badge ${order.status === 0 ? 'badge-warning' :
                                                    order.status === 1 ? 'badge-info' :
                                                        order.status === 2 ? 'badge-success' :
                                                            'badge-danger'
                                                } px-3 py-2`}>
                                                {order.statusText}
                                            </span>
                                        </p>
                                    </div>
                                    <div className="d-flex gap-2">
                                        <button className="btn btn-sm"
                                            onClick={() => window.location.href = `/don-hang/${order.id}`}
                                            style={{ border: '2px solid #00d4ff', color: '#00d4ff', borderRadius: '20px' }}>
                                            👁 Xem chi tiết
                                        </button>
                                        {order.status === 0 && (
                                            <button className="btn btn-sm btn-danger"
                                                onClick={() => handleCancel(order.id)}
                                                style={{ borderRadius: '20px' }}>
                                                ❌ Hủy đơn
                                            </button>
                                        )}
                                        {order.status === 3 && (
                                            <button className="btn btn-sm btn-danger"
                                                onClick={() => handleDelete(order.id)}
                                                style={{ borderRadius: '20px' }}>
                                                🗑 Xóa
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
function HeroBanner() {
    const [current, setCurrent] = React.useState(0);
    const [products, setProducts] = React.useState([]);

    React.useEffect(() => {
        fetch('https://localhost:7046/api/products')
            .then(res => res.json())
            .then(data => setProducts(data.slice(0, 3)));
    }, []);

    React.useEffect(() => {
        const timer = setInterval(() => {
            setCurrent(c => (c + 1) % 3);
        }, 3000);
        return () => clearInterval(timer);
    }, []);

    const slides = [
        { title: 'GAMING GEAR', highlight: 'ĐỈNH CAO', desc: 'Chuột gaming, bàn phím cơ, tai nghe — tất cả tại ANHTECH' },
        { title: 'BÀN PHÍM CƠ', highlight: 'CAO CẤP', desc: 'Switch Cherry MX, Gateron — trải nghiệm gõ phím đỉnh cao' },
        { title: 'CHUỘT GAMING', highlight: 'CHÍNH HÃNG', desc: 'Logitech, Razer, SteelSeries — độ chính xác tuyệt đối' },
    ];

    const banners = ['/banner4.jpg', '/banner5.jpg', '/banner6.jpg'];
    const bgImage = banners[current];

    return (
        <div style={{
            position: 'relative',
            height: '420px',
            overflow: 'hidden',
            background: 'transparent'
        }}>
            {/* Hình nền full */}
            {bgImage && (
                <img src={bgImage} alt="banner"
                    style={{
                        position: 'absolute', top: 0, left: 0,
                        width: '100%', height: '100%',
                        objectFit: 'cover',
                        opacity: 1,
                        transition: 'all 0.8s ease'
                    }} />
            )}
            
            {/* Nội dung chữ nổi */}
            <div className="container" style={{ position: 'relative', zIndex: 2, paddingTop: '100px' }}>
                <h1 style={{ color: '#fff', fontWeight: 900, fontSize: '48px', marginBottom: '10px' }}>
                    {slides[current].title} <span style={{ color: '#00d4ff' }}>{slides[current].highlight}</span>
                </h1>
                <p style={{ color: '#ccc', fontSize: '16px', marginBottom: '30px' }}>{slides[current].desc}</p>
                <Link to="/cua-hang" className="btn-banner">🛒 Mua Ngay</Link>
            </div>
            {/* Dots */}
            <div style={{
                position: 'absolute', bottom: '20px', left: '50%',
                transform: 'translateX(-50%)', display: 'flex', gap: '8px', zIndex: 2
            }}>
                {slides.map((_, i) => (
                    <span key={i} onClick={() => setCurrent(i)}
                        style={{
                            width: '12px', height: '12px', borderRadius: '50%',
                            background: i === current ? '#00d4ff' : 'rgba(255,255,255,0.5)',
                            cursor: 'pointer', display: 'inline-block',
                            transition: 'background 0.3s'
                        }} />
                ))}
            </div>
        </div>
    );
}
function App() {
    const [cartCount, setCartCount] = React.useState(
        JSON.parse(localStorage.getItem('cart') || '[]').reduce((sum, item) => sum + item.quantity, 0)
    );

    const updateCartCount = () => {
        const count = JSON.parse(localStorage.getItem('cart') || '[]').reduce((sum, item) => sum + item.quantity, 0);
        setCartCount(count);
    };
    return (
        <BrowserRouter>
            <div>
                {/* TOPBAR */}
                <div className="topbar">
                    <div className="container">
                        <div className="d-flex justify-content-between align-items-center">
                            <div>
                                <span>📞 Hotline: 0901.34.7722</span>
                                <a href="mailto:support@anhtech.vn" className="ml-3">✉ support@anhtech.vn</a>
                            </div>
                            <div>
                                {JSON.parse(localStorage.getItem('user') || 'null') ? (
                                    <span style={{ color: '#00d4ff', fontWeight: 700 }}>
                                        👤 {JSON.parse(localStorage.getItem('user')).fullName}
                                        <span
                                            onClick={() => { localStorage.removeItem('user'); window.location.href = '/'; }}
                                            className="ml-3"
                                            style={{ color: '#aaa', cursor: 'pointer', fontSize: '12px' }}>
                                            Đăng xuất
                                        </span>
                                    </span>
                                ) : (
                                    <>
                                        <Link to="/dang-nhap" style={{ color: '#aaa', textDecoration: 'none' }}>Đăng nhập</Link>
                                        <Link to="/dang-ky" className="ml-3" style={{ color: '#aaa', textDecoration: 'none' }}>Đăng ký</Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* HEADER */}
                <header className="main-header">
                    <div className="container">
                        <div className="d-flex justify-content-between align-items-center">
                            <Link to="/" className="logo">ANH<span>TECH</span>.Store</Link>
                            <div className="search-bar" style={{ width: '400px' }}>
                                <input
                                    type="text"
                                    placeholder="Tìm kiếm chuột gaming, bàn phím cơ..."
                                    id="searchInput"
                                    onKeyDown={e => {
                                        if (e.key === 'Enter') {
                                            window.location.href = `/tim-kiem?q=${e.target.value}`;
                                        }
                                    }}
                                />
                                <button onClick={() => {
                                    const q = document.getElementById('searchInput').value;
                                    window.location.href = `/tim-kiem?q=${q}`;
                                }}>🔍</button>
                            </div>
                            <Link to="/gio-hang" style={{ textDecoration: 'none', color: '#1a1a2e', position: 'relative', fontSize: '22px' }}>
                                🛒
                                <span className="cart-badge">
                                    {cartCount}
                                </span>
                            </Link>
                        </div>
                    </div>
                </header>

                {/* NAV */}
                <nav className="main-nav">
                    <div className="container">
                        <Link to="/">Trang Chủ</Link>
                        <Link to="/cua-hang">Cửa Hàng</Link>
                        <Link to="/tin-tuc">Tin Tức / Blog</Link>
                        <Link to="/ve-chung-toi">Về Chúng Tôi</Link>
                        <Link to="/don-hang">📦 Đơn hàng</Link>
                    </div>
                </nav>

                {/* BANNER chỉ trang chủ */}
                <Routes>
                    <Route path="/" element={<HeroBanner />} />
                </Routes>

                {/* ROUTES */}
                <Routes>
                    <Route path="/" element={<HomePage onCartUpdate={updateCartCount} />} />
                    <Route path="/cua-hang" element={<CuaHangPage />} />
                    <Route path="/tin-tuc" element={<TinTucPage />} />
                    <Route path="/ve-chung-toi" element={<VeChungToiPage />} />
                    <Route path="/dang-nhap" element={<DangNhapPage />} />
                    <Route path="/dang-ky" element={<DangKyPage />} />
                    <Route path="/san-pham/:id" element={<ProductDetailPage />} />
                    <Route path="/dat-hang/:id" element={<DatHangPage />} />
                    <Route path="/tim-kiem" element={<TimKiemPage />} />
                    <Route path="/gio-hang" element={<GioHangPage />} />
                    <Route path="/thanh-toan" element={<ThanhToanPage />} />
                    <Route path="/post/:id" element={<PostDetailPage />} />
                    <Route path="/don-hang" element={<DonHangCuaToiPage />} />
                    <Route path="/don-hang/:id" element={<DonHangDetailPage />} />
                </Routes>

                {/* FOOTER */}
                <footer className="main-footer">
                    <div className="container">
                        <div className="row mb-4">
                            <div className="col-md-5">
                                <div className="footer-logo">ANH<span>TECH</span>.Store</div>
                                <p style={{ fontSize: '13px', lineHeight: '1.7' }}>Hệ thống bán lẻ thiết bị gaming hàng đầu. Sản phẩm chính hãng, giao hàng nhanh toàn quốc.</p>
                            </div>
                            <div className="col-md-3">
                                <div className="footer-title">CHÍNH SÁCH</div>
                                <ul className="footer-links">
                                    <li><a href="#">Chính sách giao hàng</a></li>
                                    <li><a href="#">Chính sách đổi trả</a></li>
                                    <li><a href="#">Bảo mật thông tin</a></li>
                                </ul>
                            </div>
                            <div className="col-md-4">
                                <div className="footer-title">LIÊN HỆ</div>
                                <ul className="footer-links">
                                    <li>📍 TP. Hồ Chí Minh</li>
                                    <li>📞 0901.34.7722</li>
                                    <li>✉ support@anhtech.vn</li>
                                </ul>
                            </div>
                        </div>
                        <div className="footer-bottom">
                            © 2026 ANHTECH Store. All Rights Reserved.
                        </div>
                    </div>
                </footer>
            </div>
        </BrowserRouter>
    );
}

export default App;