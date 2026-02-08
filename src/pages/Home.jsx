import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
    const heroRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ['start start', 'end start']
    });

    // Parallax transforms
    const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
    const textY = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

    const activities = [
        {
            icon: '🏕️',
            title: 'Camping',
            description: 'Disconnect from the digital world and reconnect with nature under the stars.'
        },
        {
            icon: '🥾',
            title: 'Hiking',
            description: 'Explore breathtaking trails and discover hidden gems in the wilderness.'
        },
        {
            icon: '🛶',
            title: 'Kayaking',
            description: 'Paddle through serene waters and experience nature from a unique perspective.'
        },
        {
            icon: '🧗',
            title: 'Rock Climbing',
            description: 'Challenge yourself and conquer new heights with our climbing expeditions.'
        },
    ];

    const stats = [
        { value: '500+', label: 'Active Members' },
        { value: '50+', label: 'Annual Trips' },
        { value: '15+', label: 'Countries Explored' },
        { value: '10', label: 'Years Strong' },
    ];

    return (
        <div className="home">
            {/* Hero Section with Parallax */}
            <section className="hero" ref={heroRef}>
                <motion.div
                    className="hero__background"
                    style={{ y: backgroundY }}
                />
                <div className="hero__overlay" />

                <motion.div
                    className="hero__content"
                    style={{ y: textY, opacity, scale }}
                >
                    <motion.img
                        src="/logo.png"
                        alt="IOD Logo"
                        className="hero__logo"
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                    />

                    <motion.h1
                        className="hero__title"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        International Outdoor Devils
                    </motion.h1>

                    <motion.p
                        className="hero__tagline"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        Exploring the Wild, Together.
                    </motion.p>

                    <motion.div
                        className="hero__cta"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                    >
                        <Link to="/join" className="btn btn-primary">
                            Join the Adventure
                        </Link>
                        <Link to="/events" className="btn btn-outline">
                            View Upcoming Trips
                        </Link>
                    </motion.div>
                </motion.div>

                <motion.div
                    className="hero__scroll-indicator"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                >
                    <span>Scroll to Explore</span>
                    <div className="hero__scroll-arrow">↓</div>
                </motion.div>
            </section>

            {/* Mission Section */}
            <section className="mission section">
                <div className="container">
                    <motion.div
                        className="mission__content"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="gradient-text">Our Mission</h2>
                        <p className="mission__text">
                            We are a student-led organization dedicated to fostering a love for the outdoors.
                            From weekend camping trips to international expeditions, we bring together adventure
                            seekers who share a passion for exploring nature's wonders.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats section">
                <div className="container">
                    <div className="stats__grid">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                className="stats__item"
                                initial={{ opacity: 0, scale: 0.5 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <span className="stats__value">{stat.value}</span>
                                <span className="stats__label">{stat.label}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Activities Section */}
            <section className="activities section">
                <div className="container">
                    <motion.h2
                        className="text-center gradient-text"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        What We Do
                    </motion.h2>

                    <div className="activities__grid">
                        {activities.map((activity, index) => (
                            <motion.div
                                key={activity.title}
                                className="activity-card card"
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.15 }}
                                whileHover={{ scale: 1.03 }}
                            >
                                <span className="activity-card__icon">{activity.icon}</span>
                                <h3 className="activity-card__title">{activity.title}</h3>
                                <p className="activity-card__description">{activity.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta section">
                <div className="container">
                    <motion.div
                        className="cta__content"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2>Ready to Start Your Adventure?</h2>
                        <p>Join hundreds of students who have discovered their love for the outdoors.</p>
                        <Link to="/join" className="btn btn-primary">
                            Become a Devil 🔥
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Home;
