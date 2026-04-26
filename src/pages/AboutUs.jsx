import './AboutUs.css';

const AboutUs = () => {
  return (
    <div className="about-page">
      <div className="about-hero">
        <h1>Our Heritage</h1>
        <p>A legacy woven in silk and tradition.</p>
      </div>

      <div className="container section-padding">
        <div className="about-content">
          <div className="about-text">
            <h2>The Sutrangi Silks Story</h2>
            <p>Founded on a deep reverence for Indian textiles, Sutrangi Silks began as a small endeavor to preserve the dying arts of handloom weaving. We noticed that pure, authentic silks were becoming harder to find, often hidden behind commercialized production.</p>
            <p>Our journey took us into the heart of India's weaving clusters—from the bylanes of Varanasi to the vibrant towns of Kanchipuram. We built relationships directly with artisan families whose skills have been passed down for generations.</p>
            <p>Today, Sutrangi Silks is more than a brand; it is a celebration of our culture. Every saree in our collection is a testament to the weaver's dedication, bringing you traditional elegance with a modern sensibility.</p>
          </div>
          <div className="about-images">
            <img src="/loom.jpg" alt="Weaving loom" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
