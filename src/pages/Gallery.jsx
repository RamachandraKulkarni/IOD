import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Gallery.css';

const Gallery = () => {
    const [selectedImage, setSelectedImage] = useState(null);

    const galleryImages = [
        {
            id: 1,
            src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            title: 'Mountain Vista',
            location: 'Swiss Alps',
        },
        {
            id: 2,
            src: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            title: 'Lakeside Camp',
            location: 'Lake Tahoe, CA',
        },
        {
            id: 3,
            src: 'https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            title: 'Summit Climb',
            location: 'Rocky Mountains',
        },
        {
            id: 4,
            src: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            title: 'Trail Friends',
            location: 'Pacific Crest Trail',
        },
        {
            id: 5,
            src: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            title: 'Kayak Morning',
            location: 'Columbia River',
        },
        {
            id: 6,
            src: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            title: 'Desert Nights',
            location: 'Joshua Tree, CA',
        },
        {
            id: 7,
            src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            title: 'Golden Hour',
            location: 'Yosemite Valley',
        },
        {
            id: 8,
            src: 'https://images.unsplash.com/photo-1533240332313-0db49b459ad6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            title: 'Canyon Exploration',
            location: 'Grand Canyon, AZ',
        },
        {
            id: 9,
            src: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            title: 'Tropical Paradise',
            location: 'Hawaii',
        },
    ];

    return (
        <div className="gallery">
            {/* Hero */}
            <section className="gallery-hero">
                <div className="gallery-hero__background" />
                <div className="gallery-hero__overlay" />
                <motion.div
                    className="gallery-hero__content"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1>Adventure Gallery</h1>
                    <p>Memories from our wildest journeys</p>
                </motion.div>
            </section>

            {/* Gallery Grid */}
            <section className="gallery-grid section">
                <div className="container">
                    <div className="gallery-grid__masonry">
                        {galleryImages.map((image, index) => (
                            <motion.div
                                key={image.id}
                                className="gallery-item"
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ scale: 1.02 }}
                                onClick={() => setSelectedImage(image)}
                                layoutId={`image-${image.id}`}
                            >
                                <img src={image.src} alt={image.title} />
                                <div className="gallery-item__overlay">
                                    <h3>{image.title}</h3>
                                    <span>{image.location}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Lightbox */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        className="lightbox"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedImage(null)}
                    >
                        <motion.div
                            className="lightbox__content"
                            layoutId={`image-${selectedImage.id}`}
                        >
                            <img src={selectedImage.src} alt={selectedImage.title} />
                            <div className="lightbox__info">
                                <h3>{selectedImage.title}</h3>
                                <span>{selectedImage.location}</span>
                            </div>
                        </motion.div>
                        <button className="lightbox__close" onClick={() => setSelectedImage(null)}>
                            ✕
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Gallery;
