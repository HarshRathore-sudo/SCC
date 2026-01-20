const anniversaryItems = [
    { id: 1, icon: '🎵', title: 'Anniversary Concerts', description: "Special performances commemorating 25 years of the choir's musical journey." },
    { id: 2, icon: '💿', title: 'Special Releases', description: 'Commemorative albums featuring historic recordings and new arrangements.' },
    { id: 3, icon: '🎬', title: 'Documentary', description: "An intimate look at the choir's journey from Shillong to the world stage." },
    { id: 4, icon: '🙏', title: 'Tribute Performances', description: 'Honoring the legacy of Neil Nongkynrih and the founding members.' }
];

function Anniversary() {
    return (
        <section id="anniversary" className="section-light">
            <div className="container">
                <span className="section-heading">Celebration</span>
                <h2 className="section-title">25 Years of Harmony</h2>
                <p className="anniversary-subtitle">A quarter century of excellence, unity, and musical legacy</p>

                <div className="anniversary-grid">
                    {anniversaryItems.map((item) => (
                        <div key={item.id} className="anniversary-card fade-in">
                            <div className="anniversary-card-icon">{item.icon}</div>
                            <h4>{item.title}</h4>
                            <p>{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Anniversary;
