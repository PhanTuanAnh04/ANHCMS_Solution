import React, { useState, useEffect } from 'react';
import blogService from '../services/blogService';

const PostList = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                setLoading(true);
                const data = await blogService.getAllPosts();
                setPosts(data);
            } catch (error) {
                console.error("Quá trình kết nối API bài viết thất bại:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchPosts();
    }, []);

    if (loading) {
        return (
            <div className="text-center my-5">
                <div className="spinner-border text-info" role="status"></div>
                <p className="mt-2 text-muted small">Đang tải tin tức gaming...</p>
            </div>
        );
    }

    return (
        <div>
            {posts.length === 0 ? (
                <div className="text-center py-4">
                    <p className="text-muted">Hiện tại chưa có bài viết nào.</p>
                </div>
            ) : (
                <div className="row">
                    {posts.map((item) => (
                        <div className="col-md-4 mb-4" key={item.id}>
                            <div className="card h-100 shadow-sm" style={{ borderRadius: '10px', overflow: 'hidden', border: '1px solid #eee' }}>
                                {item.imageUrl ? (
                                    <img src={`https://localhost:7046${item.imageUrl}`}
                                        alt={item.title}
                                        style={{ height: '180px', objectFit: 'cover', width: '100%' }} />
                                ) : (
                                    <div style={{ height: '180px', background: 'linear-gradient(135deg, #1a1a2e, #0f3460)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <span style={{ fontSize: '40px' }}>🎮</span>
                                    </div>
                                )}
                                <div className="card-body p-3">
                                    <p className="text-muted" style={{ fontSize: '11px', marginBottom: '8px' }}>
                                        📅 {new Date(item.createdDate).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })}
                                    </p>
                                    <h6 style={{ fontWeight: 700, color: '#1a1a2e', fontSize: '14px', marginBottom: '8px' }}>
                                        {item.title}
                                    </h6>
                                    <p className="text-muted" style={{ fontSize: '12px', lineHeight: '1.5' }}>
                                        {item.shortDescription || 'Khám phá bí quyết và xu hướng gaming mới nhất...'}
                                    </p>
                                </div>
                                <div className="card-footer bg-white border-0 p-3 pt-0">
                                    <a href={`/post/${item.id}`}
                                        style={{ color: '#00d4ff', fontWeight: 600, fontSize: '13px', textDecoration: 'none' }}>
                                        Đọc bài viết →
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default PostList;