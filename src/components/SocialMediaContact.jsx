import React from 'react';

function SocialMediaContact() {
    const socialLinks = [
        {
            name: 'WhatsApp',
            icon: 'fab fa-whatsapp',
            url: 'https://wa.me/234XXXXXXXXXX',
            color: '#25D366'
        },
        {
            name: 'Instagram',
            icon: 'fab fa-instagram',
            url: 'https://instagram.com',
            color: '#E4405F'
        },
        {
            name: 'Facebook',
            icon: 'fab fa-facebook',
            url: 'https://facebook.com',
            color: '#1877F2'
        },
        {
            name: 'Twitter',
            icon: 'fab fa-twitter',
            url: 'https://twitter.com',
            color: '#1DA1F2'
        }
    ];

    return (
        <section className="social-contact-section">
            <div className="social-contact-content">
                <h2>Contact Us to Get Yours</h2>
                <p>Connect with us on social media or send us a message to place your order</p>

                <div className="social-links-grid">
                    {socialLinks.map((social) => (
                        <a
                            key={social.name}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="social-link-card"
                            style={{ '--hover-color': social.color }}
                        >
                            <i className={social.icon}></i>
                            <span>{social.name}</span>
                        </a>
                    ))}
                </div>

                <div className="contact-cta">
                    <a
                        href="https://wa.me/234XXXXXXXXXX"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-large"
                    >
                        <i className="fab fa-whatsapp"></i>
                        Order via WhatsApp
                    </a>
                </div>
            </div>
        </section>
    );
}

export default SocialMediaContact;
