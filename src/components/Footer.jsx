import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        { name: 'Instagram', icon: '📷', url: '#' },
        { name: 'Discord', icon: '💬', url: '#' },
        { name: 'Twitter', icon: '🐦', url: '#' },
    ];

    const quickLinks = [
        { path: '/about', label: 'About Us' },
        { path: '/events', label: 'Events' },
        { path: '/gallery', label: 'Gallery' },
        { path: '/join', label: 'Join Us' },
    ];

    return (
        <footer className="footer">
            <div className="footer__content">
                <div className="footer__brand">
                    <motion.img
                        src="/logo.png"
                        alt="IOD Logo"
                        className="footer__logo"
                        whileHover={{ rotate: 10, scale: 1.1 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                    />
                    <h3 className="footer__title">International Outdoor Devils</h3>
                    <p className="footer__tagline">Exploring the Wild, Together.</p>
                </div>

                <div className="footer__links">
                    <h4 className="footer__heading">Quick Links</h4>
                    <ul>
                        {quickLinks.map((link) => (
                            <li key={link.path}>
                                <Link to={link.path} className="footer__link">
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="footer__social">
                    <h4 className="footer__heading">Connect With Us</h4>
                    <div className="footer__social-icons">
                        {socialLinks.map((social) => (
                            <motion.a
                                key={social.name}
                                href={social.url}
                                className="footer__social-link"
                                whileHover={{ scale: 1.2, y: -5 }}
                                whileTap={{ scale: 0.9 }}
                                title={social.name}
                            >
                                {social.icon}
                            </motion.a>
                        ))}
                    </div>
                </div>

                <div className="footer__newsletter">
                    <h4 className="footer__heading">Stay Updated</h4>
                    <p>Get notified about upcoming adventures!</p>
                    <div className="footer__form">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="footer__input"
                        />
                        <motion.button
                            className="footer__btn"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Subscribe
                        </motion.button>
                    </div>
                </div>
            </div>

            <div className="footer__bottom">
                <p>© {currentYear} International Outdoor Devils. All rights reserved.</p>
                <p>Made with ❤️ for adventure seekers everywhere.</p>
            </div>
        </footer>
    );
};

export default Footer;
