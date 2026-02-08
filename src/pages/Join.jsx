import { useState } from 'react';
import { motion } from 'framer-motion';
import './Join.css';

const Join = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        experience: 'beginner',
        interests: [],
        message: '',
    });

    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        if (type === 'checkbox') {
            setFormData(prev => ({
                ...prev,
                interests: checked
                    ? [...prev.interests, value]
                    : prev.interests.filter(i => i !== value)
            }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate form submission
        console.log('Form submitted:', formData);
        setIsSubmitted(true);
    };

    const interestOptions = [
        { value: 'hiking', label: '🥾 Hiking' },
        { value: 'camping', label: '🏕️ Camping' },
        { value: 'kayaking', label: '🛶 Kayaking' },
        { value: 'climbing', label: '🧗 Climbing' },
        { value: 'skiing', label: '⛷️ Skiing' },
        { value: 'photography', label: '📷 Nature Photography' },
    ];

    const benefits = [
        { icon: '🎒', title: 'Gear Rentals', description: 'Access to quality outdoor equipment at discounted rates' },
        { icon: '🗺️', title: 'Guided Trips', description: 'Expert-led adventures to stunning destinations' },
        { icon: '👥', title: 'Community', description: 'Connect with fellow adventure enthusiasts' },
        { icon: '🎓', title: 'Workshops', description: 'Learn survival skills, navigation, and more' },
    ];

    return (
        <div className="join">
            {/* Hero */}
            <section className="join-hero">
                <div className="join-hero__background" />
                <div className="join-hero__overlay" />
                <motion.div
                    className="join-hero__content"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1>Join the Devils</h1>
                    <p>Your adventure starts here</p>
                </motion.div>
            </section>

            {/* Benefits Section */}
            <section className="benefits section">
                <div className="container">
                    <motion.h2
                        className="text-center gradient-text"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        Member Benefits
                    </motion.h2>
                    <div className="benefits__grid">
                        {benefits.map((benefit, index) => (
                            <motion.div
                                key={benefit.title}
                                className="benefit-card card"
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <span className="benefit-card__icon">{benefit.icon}</span>
                                <h3>{benefit.title}</h3>
                                <p>{benefit.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Join Form Section */}
            <section className="join-form-section section">
                <div className="container">
                    <div className="join-form__wrapper">
                        <motion.div
                            className="join-form__info"
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="gradient-text">Ready to Explore?</h2>
                            <p>
                                Joining International Outdoor Devils is your first step toward
                                unforgettable outdoor adventures. Fill out the form and we'll
                                get in touch with all the details!
                            </p>
                            <div className="join-form__contact">
                                <div className="contact-item">
                                    <span>📧</span>
                                    <a href="mailto:info@outdoordevils.org">info@outdoordevils.org</a>
                                </div>
                                <div className="contact-item">
                                    <span>📍</span>
                                    <span>Student Union, Room 304</span>
                                </div>
                                <div className="contact-item">
                                    <span>🕐</span>
                                    <span>Meetings: Thursdays, 6 PM</span>
                                </div>
                            </div>
                            <div className="join-form__social">
                                <h4>Follow Us</h4>
                                <div className="social-links">
                                    <motion.a href="#" whileHover={{ scale: 1.2 }}>📷</motion.a>
                                    <motion.a href="#" whileHover={{ scale: 1.2 }}>💬</motion.a>
                                    <motion.a href="#" whileHover={{ scale: 1.2 }}>🐦</motion.a>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            className="join-form__form"
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            {!isSubmitted ? (
                                <form onSubmit={handleSubmit}>
                                    <div className="form-group">
                                        <label htmlFor="name">Full Name *</label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            placeholder="Your full name"
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="email">Email Address *</label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            placeholder="your.email@example.com"
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="phone">Phone Number</label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="(123) 456-7890"
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="experience">Outdoor Experience</label>
                                        <select
                                            id="experience"
                                            name="experience"
                                            value={formData.experience}
                                            onChange={handleChange}
                                        >
                                            <option value="beginner">Beginner - Just getting started</option>
                                            <option value="intermediate">Intermediate - Some experience</option>
                                            <option value="advanced">Advanced - Seasoned adventurer</option>
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label>Activities You're Interested In</label>
                                        <div className="checkbox-group">
                                            {interestOptions.map(option => (
                                                <label key={option.value} className="checkbox-label">
                                                    <input
                                                        type="checkbox"
                                                        name="interests"
                                                        value={option.value}
                                                        checked={formData.interests.includes(option.value)}
                                                        onChange={handleChange}
                                                    />
                                                    <span>{option.label}</span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="message">Anything else you'd like us to know?</label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            rows="4"
                                            placeholder="Tell us about yourself..."
                                        ></textarea>
                                    </div>

                                    <motion.button
                                        type="submit"
                                        className="btn btn-primary btn-full"
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        Submit Application 🔥
                                    </motion.button>
                                </form>
                            ) : (
                                <motion.div
                                    className="form-success"
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                >
                                    <span className="form-success__icon">🎉</span>
                                    <h3>Welcome to the Family!</h3>
                                    <p>We've received your application. Check your email for next steps!</p>
                                </motion.div>
                            )}
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Join;
