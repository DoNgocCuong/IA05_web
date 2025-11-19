import React, { useState, useEffect, useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import { fetchPhotos } from "../api/picsum";

export default function PhotoList() {
    const [photos, setPhotos] = useState([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);

    const loadMore = useCallback(async () => {
        if (loading) return;

        setLoading(true);
        const newPhotos = await fetchPhotos(page);
        setPhotos((prev) => [...prev, ...newPhotos]);
        setLoading(false);
    }, [page, loading]);

    useEffect(() => {
        loadMore();
    }, [page]);

    // Infinite Scroll
    useEffect(() => {
        function onScroll() {
            if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 300) {
                setPage((p) => p + 1);
            }
        }
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <div className="photos-grid">
            {photos.map((p) => (
                <Link to={`/photos/${p.id}`} key={p.id} className="photo-card">
                    <img src={p.download_url} alt="" />
                    <div className="photo-info">{p.author}</div>
                </Link>
            ))}

            {loading && <div className="loading">Loading...</div>}
        </div>
    );
}
