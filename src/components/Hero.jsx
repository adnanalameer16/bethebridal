import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">Be The Bridal Studio</h1>
        <p className="hero-tagline">Timeless Elegance in Every Piece</p>
        <a href="#shop" className="hero-cta">Explore Collection</a>
      </div>
    </section>
  );
};

export default Hero;
