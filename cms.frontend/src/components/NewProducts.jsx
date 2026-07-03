import React from 'react';
import ProductMiniCard from './ProductMiniCard';

function NewProducts({ onCartUpdate }) {
    const [newProducts, setNewProducts] = React.useState([]);

    React.useEffect(() => {
        fetch('https://localhost:7046/api/products')
            .then(res => res.json())
            .then(data => {
                const newest = [...data].sort((a, b) => b.id - a.id).slice(0, 3);
                setNewProducts(newest);
            });
    }, []);

    return (
        <div>
            <h2 className="section-title">🆕 Sản Phẩm Mới Nhất</h2>
            <div className="row mb-5">
                {newProducts.map(item => (
                    <ProductMiniCard key={item.id} item={item} onCartUpdate={onCartUpdate} />
                ))}
            </div>
        </div>
    );
}

export default NewProducts;