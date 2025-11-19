import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "../App.css";   // hoặc file css chung của mày

export default function PhotoDetail() {
    const { id } = useParams();
    const [photo, setPhoto] = useState(null);

    useEffect(() => {
        fetch(`https://picsum.photos/id/${id}/info`)
            .then(res => res.json())
            .then(data => setPhoto(data));
    }, [id]);

    if (!photo) return <h2 className="loading">Đang tải...</h2>;

    return (
        <div className="detail-container">

            {/* ======= NÚT QUAY LẠI ======= */}
            <Link className="back-button" to="/">
                ← Quay về trang đầu
            </Link>
            {/* ============================ */}

            <img
                src={photo.download_url}
                alt={photo.author}
                className="detail-img"
            />

            <h1 className="detail-title">Ảnh #{photo.id}</h1>

            <p><strong>Tác giả:</strong> {photo.author}</p>
            <p><strong>Kích thước:</strong> {photo.width} × {photo.height}</p>

            <p><strong>Mô tả:</strong> Không có mô tả từ API này.</p>

        </div>
    );
}
