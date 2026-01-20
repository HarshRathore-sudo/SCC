const categories = [
    {
        name: 'Bollywood in Harmony',
        albums: [
            { id: 1, title: 'Vande Mataram', streaming: 'Spotify • Apple • YouTube' },
            { id: 2, title: 'Bollywood Classics Acapella', streaming: 'Spotify • Apple • YouTube' }
        ]
    },
    {
        name: 'Sacred & Devotional',
        albums: [
            { id: 1, title: 'Christmas Carols', streaming: 'Spotify • Apple • YouTube' },
            { id: 2, title: 'Hymns of Praise', streaming: 'Spotify • Apple • YouTube' }
        ]
    },
    {
        name: 'Western & Classical',
        albums: [
            { id: 1, title: 'A Capella Classics', streaming: 'Spotify • Apple • YouTube' }
        ]
    },
    {
        name: 'Anniversary Works',
        albums: [
            { id: 1, title: '25 Years – Commemorative Album', streaming: 'Coming Soon', isComingSoon: true }
        ]
    }
];

function Repertoire() {
    return (
        <section id="repertoire" className="section-light">
            <div className="container">
                <span className="section-heading text-center" style={{ display: 'block' }}>The Music</span>
                <h2 className="section-title">Repertoire</h2>

                {categories.map((category) => (
                    <div key={category.name} className="repertoire-category fade-in">
                        <h3 className="category-label">{category.name}</h3>
                        <div className="album-grid">
                            {category.albums.map((album) => (
                                <div key={album.id} className="album-card">
                                    <img
                                        src={album.isComingSoon
                                            ? 'https://placehold.co/80x80/2a0f14/c9a14a?text=25'
                                            : 'https://placehold.co/80x80/2a0f14/c9a14a?text=♪'}
                                        alt="Album Cover"
                                        className="album-cover"
                                    />
                                    <div className="album-info">
                                        <h4>{album.title}</h4>
                                        <div className="streaming-icons">
                                            <span style={{ color: 'var(--gold-dark)', fontSize: '0.8rem' }}>
                                                {album.streaming}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Repertoire;
