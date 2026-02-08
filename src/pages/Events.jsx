import { motion } from 'framer-motion';
import './Events.css';

const Events = () => {
    const upcomingEvents = [
        {
            id: 1,
            title: 'Spring Mountain Expedition',
            date: 'March 15-17, 2026',
            location: 'Rocky Mountains, CO',
            type: 'Hiking',
            spots: 12,
            image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            description: 'A challenging 3-day hike through breathtaking mountain trails.',
        },
        {
            id: 2,
            title: 'Lake Camping Weekend',
            date: 'April 5-7, 2026',
            location: 'Lake Tahoe, CA',
            type: 'Camping',
            spots: 20,
            image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            description: 'Relax by the lake, stargaze, and enjoy campfire stories.',
        },
        {
            id: 3,
            title: 'Kayaking Adventure',
            date: 'April 20, 2026',
            location: 'Columbia River Gorge, OR',
            type: 'Water Sports',
            spots: 8,
            image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            description: 'Paddle through scenic waterways and enjoy the spring weather.',
        },
        {
            id: 4,
            title: 'Desert Night Hike',
            date: 'May 10, 2026',
            location: 'Joshua Tree, CA',
            type: 'Night Hiking',
            spots: 15,
            image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            description: 'Experience the magic of the desert under a starlit sky.',
        },
    ];

    return (
        <div className="events">
            {/* Hero */}
            <section className="events-hero">
                <div className="events-hero__background" />
                <div className="events-hero__overlay" />
                <motion.div
                    className="events-hero__content"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1>Upcoming Adventures</h1>
                    <p>Where will your next journey take you?</p>
                </motion.div>
            </section>

            {/* Events Grid */}
            <section className="events-list section">
                <div className="container">
                    <div className="events-list__grid">
                        {upcomingEvents.map((event, index) => (
                            <motion.article
                                key={event.id}
                                className="event-card"
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15 }}
                                whileHover={{ y: -10 }}
                            >
                                <div className="event-card__image">
                                    <img src={event.image} alt={event.title} />
                                    <span className="event-card__type">{event.type}</span>
                                </div>
                                <div className="event-card__content">
                                    <div className="event-card__meta">
                                        <span className="event-card__date">📅 {event.date}</span>
                                        <span className="event-card__location">📍 {event.location}</span>
                                    </div>
                                    <h3 className="event-card__title">{event.title}</h3>
                                    <p className="event-card__description">{event.description}</p>
                                    <div className="event-card__footer">
                                        <span className="event-card__spots">
                                            {event.spots} spots left
                                        </span>
                                        <motion.button
                                            className="btn btn-primary"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            Sign Up
                                        </motion.button>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Past Events Teaser */}
            <section className="past-events section">
                <div className="container">
                    <motion.div
                        className="past-events__content"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="gradient-text">Missed Out?</h2>
                        <p>Check out our gallery to see highlights from past adventures!</p>
                        <motion.a
                            href="/gallery"
                            className="btn btn-outline"
                            whileHover={{ scale: 1.05 }}
                        >
                            View Gallery
                        </motion.a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Events;
