import { motion } from 'framer-motion';
import './About.css';

const About = () => {
    const values = [
        {
            icon: '🌲',
            title: 'Adventure',
            description: 'We embrace the thrill of exploration and the joy of discovering new places.'
        },
        {
            icon: '🤝',
            title: 'Community',
            description: 'Building lasting friendships through shared outdoor experiences.'
        },
        {
            icon: '🌍',
            title: 'Stewardship',
            description: 'Protecting and preserving nature for future generations of explorers.'
        },
        {
            icon: '💪',
            title: 'Growth',
            description: 'Challenging ourselves to step outside our comfort zones and grow.'
        },
    ];

    const teamMembers = [
        { name: 'Join Our Leadership', role: 'President', emoji: '👤' },
        { name: 'Be Part of the Team', role: 'Vice President', emoji: '👤' },
        { name: 'Lead Adventures', role: 'Trip Coordinator', emoji: '👤' },
        { name: 'Share Stories', role: 'Social Media Lead', emoji: '👤' },
    ];

    return (
        <div className="about">
            {/* Hero */}
            <section className="about-hero">
                <div className="about-hero__background" />
                <div className="about-hero__overlay" />
                <motion.div
                    className="about-hero__content"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1>About Us</h1>
                    <p>Discover the story behind the devils</p>
                </motion.div>
            </section>

            {/* Story Section */}
            <section className="story section">
                <div className="container">
                    <div className="story__grid">
                        <motion.div
                            className="story__content"
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="gradient-text">Our Story</h2>
                            <p>
                                Founded by a group of passionate students who believed that the best
                                classroom is the great outdoors, International Outdoor Devils has grown
                                from a small hiking group to a thriving community of adventure enthusiasts.
                            </p>
                            <p>
                                What started as weekend hikes has evolved into international expeditions,
                                camping adventures, and a network of friendships that span across
                                continents. We're not just a club – we're a family united by our love
                                for nature and adventure.
                            </p>
                            <p>
                                Today, we continue our mission to help students disconnect from the
                                digital world and reconnect with the natural world, one adventure at a time.
                            </p>
                        </motion.div>
                        <motion.div
                            className="story__image"
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <img
                                src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                alt="Friends hiking together"
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="values section">
                <div className="container">
                    <motion.h2
                        className="text-center gradient-text"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        Our Values
                    </motion.h2>
                    <div className="values__grid">
                        {values.map((value, index) => (
                            <motion.div
                                key={value.title}
                                className="value-card card"
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15 }}
                                whileHover={{ scale: 1.05 }}
                            >
                                <span className="value-card__icon">{value.icon}</span>
                                <h3>{value.title}</h3>
                                <p>{value.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="team section">
                <div className="container">
                    <motion.h2
                        className="text-center gradient-text"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        Leadership Team
                    </motion.h2>
                    <p className="team__subtitle">Meet the adventurers who make it all happen</p>
                    <div className="team__grid">
                        {teamMembers.map((member, index) => (
                            <motion.div
                                key={member.role}
                                className="team-card"
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -10 }}
                            >
                                <div className="team-card__avatar">{member.emoji}</div>
                                <h4>{member.name}</h4>
                                <span className="team-card__role">{member.role}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
