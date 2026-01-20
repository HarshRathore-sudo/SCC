const pressLogos = ['The Times of India', 'NDTV', 'The Hindu', 'BBC', 'Indian Express'];

const pressQuotes = [
    {
        id: 1,
        quote: "The Shillong Chamber Choir represents the finest tradition of Indian choral excellence, their harmonies are nothing short of celestial.",
        source: 'The Times of India'
    },
    {
        id: 2,
        quote: "When they perform, you don't just hear music, you feel the soul of India rising in perfect unison.",
        source: 'NDTV'
    },
    {
        id: 3,
        quote: 'A national treasure that has brought pride to India on the world stage.',
        source: 'The Hindu'
    }
];

function Press() {
    return (
        <section id="press" className="section-light">
            <div className="container">
                <span className="section-heading text-center" style={{ display: 'block' }}>Recognition</span>
                <h2 className="section-title">Press & Accolades</h2>

                <div className="press-logos">
                    {pressLogos.map((logo) => (
                        <span
                            key={logo}
                            style={{ fontFamily: 'var(--font-heading)', color: 'var(--burgundy)', fontSize: '1.25rem' }}
                        >
                            {logo}
                        </span>
                    ))}
                </div>

                <div className="press-quotes">
                    {pressQuotes.map((item) => (
                        <div key={item.id} className="press-quote fade-in">
                            "{item.quote}"
                            <cite>— {item.source}</cite>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Press;
