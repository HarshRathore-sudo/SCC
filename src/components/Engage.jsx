import { useState } from 'react';

const bookingCategories = [
    'Corporate Events',
    'Weddings',
    'Cultural Festivals',
    'Private Concerts',
    'International Tours',
    'Recording Sessions'
];

const eventTypes = [
    { value: '', label: 'Select an option' },
    { value: 'corporate', label: 'Corporate Event' },
    { value: 'wedding', label: 'Wedding' },
    { value: 'festival', label: 'Cultural Festival' },
    { value: 'private', label: 'Private Concert' },
    { value: 'international', label: 'International Tour' },
    { value: 'recording', label: 'Recording Session' },
    { value: 'other', label: 'Other' }
];

function Engage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        eventType: '',
        message: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        alert('Thank you for your inquiry! We will get back to you shortly.');
        setFormData({ name: '', email: '', eventType: '', message: '' });
    };

    return (
        <section id="engage" className="section-dark">
            <div className="container">
                <span className="section-heading text-center" style={{ display: 'block', color: 'var(--gold)' }}>
                    Invitation
                </span>
                <h2 className="section-title">Engage the Choir</h2>
                <p className="engage-subtitle">For performances, collaborations, and cultural events</p>

                <div className="booking-categories">
                    {bookingCategories.map((category) => (
                        <span key={category} className="booking-category">{category}</span>
                    ))}
                </div>

                <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="name">Your Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="eventType">Event Type</label>
                        <select
                            id="eventType"
                            name="eventType"
                            value={formData.eventType}
                            onChange={handleChange}
                            required
                        >
                            {eventTypes.map((type) => (
                                <option key={type.value} value={type.value}>{type.label}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="message">Your Message</label>
                        <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Tell us about your event, date, location, and any special requirements..."
                            required
                        />
                    </div>

                    <button type="submit" className="btn-submit">Send Inquiry</button>
                </form>
            </div>
        </section>
    );
}

export default Engage;
