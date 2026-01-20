import { useState, useEffect } from 'react';

// Helper function to extract YouTube video ID and get thumbnail
const getYouTubeThumbnail = (embedUrl) => {
    if (!embedUrl) return 'https://placehold.co/400x200/2a0f14/c9a14a?text=Coming+Soon';

    // Extract video ID from various YouTube URL formats
    const regExp = /(?:youtube\.com\/(?:embed\/|watch\?v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    const match = embedUrl.match(regExp);

    if (match && match[1]) {
        // Return high quality thumbnail
        return `https://img.youtube.com/vi/${match[1]}/hqdefault.jpg`;
    }
    return 'https://placehold.co/400x200/2a0f14/c9a14a?text=Video';
};

const archiveData = [
    {
        id: 1,
        year: '2025',
        title: 'ICC Women\'s World Cup',
        location: 'Guwahati, Assam, India',
        thumbnail: 'https://placehold.co/400x200/2a0f14/c9a14a?text=Performance',
        videoUrl: 'https://www.youtube.com/embed/ppGYHbEjaJM?si=KAOUW4MdvvW9hNGU' // Add YouTube embed URL here
    },
    {
        id: 2,
        year: '2024',
        title: 'Go Goa Grand',
        location: 'Goa, India',
        thumbnail: 'https://placehold.co/400x200/2a0f14/c9a14a?text=Performance',
        videoUrl: 'https://www.youtube.com/embed/mGcMDtG-01s?si=c7D-iFTW7C_WOVo0' // Add YouTube embed URL here
    },
    {
        id: 3,
        year: '2024',
        title: 'Sunburn Arena With Alan Walker',
        location: 'Shillong, India',
        thumbnail: 'https://placehold.co/400x200/2a0f14/c9a14a?text=Performance',
        videoUrl: 'https://www.youtube.com/embed/KXb8hHPe6ig?si=Bdic_gyezeL4HHoe' // Add YouTube embed URL here
    },
    {
        id: 4,
        year: '2023',
        title: 'G20 Summit',
        location: 'Ahmedabad, Gujarat, India',
        thumbnail: 'https://placehold.co/400x200/2a0f14/c9a14a?text=Performance',
        videoUrl: 'https://www.youtube.com/embed/aNI7g5CDP90?si=TzPJfPUNGdYY3BA4' // Add YouTube embed URL here
    },
    {
        id: 5,
        year: '2016',
        title: 'Vienna Chamber Orchestra',
        location: 'Vienna, Austria',
        thumbnail: 'https://www.youtube.com/embed/UOZiXa0ctxo?si=o3Ke0mbcK6uMZ2fL',
        videoUrl: 'https://www.youtube.com/embed/UOZiXa0ctxo?si=oxdpxn0kNSiHY4OQ' // Add YouTube embed URL here
    },
    {
        id: 6,
        year: '2016',
        title: 'European Concert Orchestra',
        location: 'Europe',
        thumbnail: 'https://placehold.co/400x200/2a0f14/c9a14a?text=Performance',
        videoUrl: 'https://www.youtube.com/embed/uqBkoiBwnR4?si=GMuiKl_wzZ-6riry' // Add YouTube embed URL here
    },
    {
        id: 7,
        year: '2015',
        title: 'Grand Preiere KBC',
        location: 'Mumbai, Maharashtra, India',
        thumbnail: 'https://placehold.co/400x200/2a0f14/c9a14a?text=Performance',
        videoUrl: 'https://www.youtube.com/embed/ngRRZolo49I?si=BnGo2iNkuvkATskQ' // Add YouTube embed URL here
    },
    {
        id: 8,
        year: '2013',
        title: 'Shillong Choir Festival',
        location: 'Shillong, India',
        thumbnail: '',
        videoUrl: 'https://www.youtube.com/embed/fbac-_WeiQY?si=N1BAdAFKcKx-kbGT' // Add YouTube embed URL here
    },
];

// Video Modal Component
function VideoModal({ isOpen, onClose, videoUrl, title }) {
    // Close on Escape key
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className="video-modal-overlay" onClick={onClose}>
            <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="video-modal-close" onClick={onClose}>×</button>
                <h3 className="video-modal-title">{title}</h3>
                <div className="video-modal-iframe-wrapper">
                    {videoUrl ? (
                        <iframe
                            src={videoUrl}
                            title={title}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    ) : (
                        <div className="video-modal-placeholder">
                            <span>Video Coming Soon</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function Performances() {
    const [selectedVideo, setSelectedVideo] = useState(null);

    const openModal = (perf) => {
        setSelectedVideo(perf);
    };

    const closeModal = () => {
        setSelectedVideo(null);
    };

    return (
        <section id="performances" className="section-light">
            <div className="container">
                <span className="section-heading text-center" style={{ display: 'block' }}>The Stages</span>
                <h2 className="section-title">Performance Archive</h2>

                <div className="archive-grid">
                    {archiveData.map((perf) => (
                        <div
                            key={perf.id}
                            className="archive-card fade-in"
                            onClick={() => openModal(perf)}
                            style={{ cursor: 'pointer' }}
                        >
                            <div className="archive-card-image-wrapper">
                                <img
                                    src={getYouTubeThumbnail(perf.videoUrl)}
                                    alt={perf.title}
                                    className="archive-card-image"
                                />
                                <div className="play-button-overlay">
                                    <span className="play-icon">▶</span>
                                </div>
                            </div>
                            <div className="archive-card-content">
                                <span className="archive-card-year">{perf.year}</span>
                                <h4 className="archive-card-title">{perf.title}</h4>
                                <p className="archive-card-location">{perf.location}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <VideoModal
                isOpen={selectedVideo !== null}
                onClose={closeModal}
                videoUrl={selectedVideo?.videoUrl}
                title={selectedVideo?.title}
            />
        </section>
    );
}

export default Performances;
