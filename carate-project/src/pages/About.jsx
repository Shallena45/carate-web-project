import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-hero">
        <h1>About CARATÉ</h1>
        <p>Crafting Timeless Elegance Since 2024</p>
      </div>

      <div className="container">
        <section className="about-story">
          <div className="story-content">
            <h2>Our Story</h2>
            <p>
              CARATÉ was born from a passion for exquisite jewelry and a commitment to bringing
              luxury to every customer. We believe that jewelry is more than just an accessory—
              it's a symbol of love, celebration, and personal expression.
            </p>
            <p>
              Each piece in our collection is carefully curated and crafted with the finest
              materials, ensuring that you receive nothing but the best. From engagement rings
              to everyday elegance, we have something special for every occasion.
            </p>
          </div>
          <div className="story-image">
            <img src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600" alt="Jewelry" />
          </div>
        </section>

        <section className="about-values">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <span className="value-icon">✨</span>
              <h3>Quality</h3>
              <p>We use only the finest materials and work with skilled artisans to create jewelry that lasts a lifetime.</p>
            </div>
            <div className="value-card">
              <span className="value-icon">💎</span>
              <h3>Authenticity</h3>
              <p>Every piece comes with a certificate of authenticity, ensuring you receive genuine, high-quality jewelry.</p>
            </div>
            <div className="value-card">
              <span className="value-icon">🤝</span>
              <h3>Trust</h3>
              <p>We build lasting relationships with our customers through transparency and exceptional service.</p>
            </div>
            <div className="value-card">
              <span className="value-icon">🌟</span>
              <h3>Innovation</h3>
              <p>We blend traditional craftsmanship with modern design to create unique, contemporary pieces.</p>
            </div>
          </div>
        </section>

        <section className="about-team">
          <h2>Meet Our Team</h2>
          <p className="team-intro">
            Our dedicated team of jewelry experts and designers work tirelessly to bring you the best collection.
          </p>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-avatar">👩‍💼</div>
              <h3>Eshal Khan</h3>
              <p>Founder & CEO</p>
            </div>
            <div className="team-member">
              <div className="member-avatar">👨‍💼</div>
              <h3>Ilma Shahzad</h3>
              <p>Head Designer</p>
            </div>
            <div className="team-member">
              <div className="member-avatar">👩‍💼</div>
              <h3>Malaika Aamir</h3>
              <p>Customer Relations</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
