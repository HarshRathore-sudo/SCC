// Import local assets
import alanWalker from '../assets/alan_walker.jpg';
import worldChoirGamesImage from '../assets/world_choir_games.jpeg';

const performances = [
    {
        id: 1,
        year: '2008 & 2012',
        title: 'World Choir Games',
        location: 'Graz, Austria & Cincinnati, USA',
        description: "Competed among the world's finest choral ensembles, bringing home medals and international recognition for India.",
        image: 'https://www.musiculture.in/wp-content/uploads/2022/11/SCC4.jpg'
    },
    {
        id: 2,
        year: '2010',
        title: 'State Performance for Barack Obama',
        location: 'New Delhi, India',
        description: 'Invited to perform at the state dinner for U.S. President Barack Obama during his historic visit to India.',
        image: worldChoirGamesImage
    },
    {
        id: 3,
        year: '2014',
        title: 'Interpol General Assembly',
        location: 'Monaco',
        description: 'Represented India at the prestigious 83rd Interpol General Assembly, performing for delegates from across the globe.',
        image: 'https://www.musiculture.in/wp-content/uploads/2022/11/SCC3.jpg'
    },
    {
        id: 4,
        year: '2015+',
        title: 'International Cultural Invitations',
        location: 'Germany, UK, Singapore & More',
        description: 'Invited as cultural ambassadors to perform at international festivals, universities, and diplomatic events worldwide.',
        image: 'https://i.scdn.co/image/ab6761670000ecd488e13eedd22c41ad8aa54017'
    },
    {
        id: 5,
        year: '2017',
        title: 'Alan Walker x Shillong Chamber Choir',
        location: 'Sunburn Arena, Shillong',
        description: 'Performed a breathtaking live choral rendition of "Faded" with Norwegian DJ Alan Walker, blending EDM with classical choir harmonics.',
        image: alanWalker
    },
    {
        id: 6,
        year: '2025',
        title: "ICC Women's Cricket World Cup",
        location: 'ACA Stadium, Guwahati',
        description: 'Delivered a stirring rendition of "Vande Mataram" at the opening ceremony, captivating audiences alongside artists Papon and Joi Barua.',
        image: 'https://nagalandpost.com/wp-content/uploads/2025/10/Shillong-Chamber-Choir-performs.jpg'
    },
];

function WorldStage() {
    return (
        <section id="world-stage" className="section-dark">
            <div className="container">
                <span className="section-heading text-center" style={{ display: 'block' }}>Act III</span>
                <h2 className="section-title">The World Stage</h2>
                <p className="world-stage-subtitle">Where Indian harmony met the world</p>

                <div className="performance-grid">
                    {performances.map((perf) => (
                        <div key={perf.id} className="performance-card fade-in">
                            <img src={perf.image} alt={perf.title} className="performance-card-image" />
                            <span className="performance-card-year">{perf.year}</span>
                            <h3 className="performance-card-title">{perf.title}</h3>
                            <p className="performance-card-location">{perf.location}</p>
                            <p className="performance-card-desc">{perf.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default WorldStage;
