function Rise() {
    return (
        <section id="rise" className="section-light">
            <div className="container">
                <span className="section-heading">Act II</span>
                <h2 className="section-title">The Rise</h2>
                <p className="text-center" style={{ color: 'var(--burgundy)', marginBottom: '2rem' }}>
                    When India discovered the choir that would make them proud.
                </p>

                <div className="rise-visual fade-in">
                    <img
                        src="https://upload.wikimedia.org/wikipedia/commons/1/17/Artists_performing_at_the_inaugural_ceremony_of_the_42nd_International_Film_Festival_of_India_%28IFFI-2011%29%2C_at_Ravindra_Bhavan%2C_in_Madgaon%2C_Goa_on_November%2C_23%2C_2011.jpg"
                        alt="Shillong Chamber Choir at India's Got Talent"
                        className="rise-main-image"
                    />
                </div>
                <div className="rise-description fade-in">
                    <span className="rise-year">2010</span>
                    <p>
                        On the national stage of <strong>India's Got Talent</strong>, the Shillong Chamber
                        Choir captivated millions with their flawless harmonies and emotional depth.
                        They didn't just win the competition, they won the hearts of a nation.
                    </p>
                    <p>
                        This moment marked the choir's entry into mainstream cultural consciousness,
                        transforming them from a regional treasure to a national phenomenon.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default Rise;
