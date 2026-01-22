import React from 'react';
import useFetch from '../hooks/useFetch';
import './PhotoGallery.css';

/**
 * PhotoGallery component that demonstrates the useFetch hook
 * Fetches and displays photos from a public API
 */
const PhotoGallery = () => {
  // Using JSONPlaceholder as a public API for demonstration
  const apiUrl = 'https://jsonplaceholder.typicode.com/photos?_limit=8';
  
  // Using our custom useFetch hook
  const { data: photos, loading, error } = useFetch(apiUrl);

  return (
    <div className="photo-gallery-container">
      <div className="gallery-header">
        <h1>Photo Gallery</h1>
        <p>Fetching photos using custom useFetch hook</p>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading photos...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="error-container">
          <p className="error-message">❌ Error: {error}</p>
        </div>
      )}

      {/* Success State - Display Photos */}
      {!loading && !error && photos && (
        <div className="photos-grid">
          {photos.map((photo) => (
            <div key={photo.id} className="photo-card">
              <div className="photo-image-wrapper">
                <img
                  src={photo.url}
                  alt={photo.title}
                  className="photo-image"
                />
              </div>
              <div className="photo-info">
                <h3>{photo.title}</h3>
                <p className="album-id">Album ID: {photo.albumId}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && (!photos || photos.length === 0) && (
        <div className="empty-state">
          <p>No photos found</p>
        </div>
      )}
    </div>
  );
};

export default PhotoGallery;
