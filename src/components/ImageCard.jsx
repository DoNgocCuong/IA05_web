import React from "react";
import { Link } from "react-router-dom";

export default function ImageCard({ photo }) {
    // Thumbnail to save bandwidth
    const thumb = `https://picsum.photos/id/${photo.id}/600/400`;

    return (
        <Link to={`/photos/${photo.id}`} className="image-card-link">
            <div className="image-card">
                <img className="thumb" src={thumb} alt={photo.author} />
                <div className="card-info">
                    <p><strong>{photo.author}</strong></p>
                </div>
            </div>
        </Link>
    );
}
