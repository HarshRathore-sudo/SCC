import patriciaImg from '../assets/Patricia.jpg';
import jessicaImg from '../assets/jessica.jpg';
import williamImg from '../assets/william.jpg';
import banlamImg from '../assets/banlam.jpg';

const voiceSections = [
    {
        type: 'sopranos',
        label: 'Sopranos',
        members: [
            { id: 1, name: 'Ibarisha Lyngdoh', voice: 'Soprano I', image: 'https://prawalprawal.wordpress.com/wp-content/uploads/2018/05/iba-photo-1-1.jpg' },
            { id: 2, name: 'Patricia Lyngdoh', voice: 'Soprano II', image: patriciaImg },
            { id: 3, name: 'Jessica Lyngdoh', voice: 'Soprano', image: jessicaImg }
        ]
    },
    {
        type: 'altos',
        label: 'Altos',
        members: [
            { id: 1, name: 'Donna Marthong', voice: 'Alto I', image: 'https://placehold.co/150x150/e8e0d2/2a0f14?text=Member' },
            { id: 2, name: 'Rishila Merang Jamir', voice: 'Alto II', image: 'https://media.licdn.com/dms/image/v2/D5603AQEekEGYVOM8mg/profile-displayphoto-crop_800_800/B56ZlX0fftJ8AI-/0/1758115007778?e=1770249600&v=beta&t=-90bF6qlAQpfMrftiWcQwr4kFgOpxI4IicFawMJFh-M' },
            { id: 3, name: 'Dorea Rangad', voice: 'Alto', image: 'https://placehold.co/150x150/e8e0d2/2a0f14?text=Member' },
            { id: 4, name: 'Keviseno Terhuja', voice: 'Alto', image: 'https://placehold.co/150x150/e8e0d2/2a0f14?text=Member' },

        ]
    },
    {
        type: 'tenors',
        label: 'Tenors',
        members: [
            { id: 1, name: 'Riewbankit Lyndem', voice: 'Tenor I', image: 'https://placehold.co/150x150/f0e9db/2a0f14?text=Member' },
            { id: 2, name: 'Sandon Melam Lyndem', voice: 'Tenor II', image: 'https://placehold.co/150x150/f0e9db/2a0f14?text=Member' },
            { id: 3, name: 'William Richmond', voice: 'Tenor II', image: williamImg }
        ]
    },
    {
        type: 'basses',
        label: 'Basses',
        members: [
            { id: 1, name: 'Banlam Lyndem', voice: 'Bass I', image: banlamImg },
        ]
    }
];

function Ensemble() {
    return (
        <section id="ensemble">
            {voiceSections.map((section) => (
                <div key={section.type} className={`voice-section ${section.type}`}>
                    <div className="container">
                        <h3 className="voice-label">{section.label}</h3>
                        <div className="members-grid">
                            {section.members.map((member) => (
                                <div key={`${section.type}-${member.id}`} className="member-card fade-in">
                                    <img
                                        src={member.image}
                                        alt={`${section.label} Member`}
                                        className="member-portrait"
                                    />
                                    <h4 className="member-name">{member.name}</h4>
                                    {/* <span className="member-voice">{member.voice}</span> */}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            ))}
        </section>
    );
}

export default Ensemble;
