import { useEffect, useRef } from 'react';

function Opening({ onCtaClick }) {
    const containerRef = useRef(null);

    useEffect(() => {
        // Create dust particles
        const container = containerRef.current;
        if (!container) return;

        const particleCount = 30;
        const particles = [];

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'dust-particle';
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.top = `${Math.random() * 100}%`;
            const size = Math.random() * 3 + 1;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.animationDelay = `${Math.random() * 15}s`;
            particle.style.animationDuration = `${Math.random() * 10 + 15}s`;
            particle.style.opacity = Math.random() * 0.5 + 0.2;
            container.appendChild(particle);
            particles.push(particle);
        }

        return () => {
            particles.forEach(p => p.remove());
        };
    }, []);

    return (
        <section id="opening" className="section-dark" ref={containerRef}>
            <div className="hero-content">
                <div className="hero-image-wrapper">
                    <img
                        src="https://i.scdn.co/image/ab6761670000ecd4861bed9a2da76d41320c457b"
                        alt="Shillong Chamber Choir - 11 Members"
                        className="hero-image"
                    />
                </div>
                <h1 className="hero-title">Shillong Chamber Choir</h1>
                <p className="hero-subtitle">Voices That Made India Proud</p>
                <p className="hero-tagline">Celebrating 25 Years of Harmony</p>
                <button className="btn-primary" onClick={onCtaClick}>
                    Enter the Legacy
                </button>
            </div>
            <div className="scroll-cue">Scroll to Begin</div>
        </section>
    );
}

export default Opening;
