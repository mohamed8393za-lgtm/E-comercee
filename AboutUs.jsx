import React from 'react';
import './AboutUs.css'
import { LuShieldCheck, LuAward, LuLeaf, LuBox, LuRefreshCw } from 'react-icons/lu';

const AboutUs = () => {
  return (
    <div>

      {/* ==================== 1. HERO SECTION ==================== */}
      <section className="hero-section">
        <div className="hero-card">
          <span className="section-tag">ESTABLISHED 2023</span>
          <h1>Designing for a more intentional life.</h1>
          <p>LUMINA was born from a desire to strip away the noise and focus on what truly matters: quality, utility, and enduring beauty.</p>
        </div>
      </section>

      <div className="spacer"></div>

      {/* ==================== 2. OUR MISSION SECTION ==================== */}
      <section className="bg-white-section">
        <div className="section-container">
          <div className="text-block">
            <span className="section-tag">OUR MISSION</span>
            <h2>Redefining the relationship between space and object.</h2>
            <p>We believe that the objects we surround ourselves with have a profound impact on our well-being. Our mission is to create pieces that promote clarity, focus, and a sense of calm.</p>
            <p>Every LUMINA product is a dialogue between form and function, designed to serve a purpose while elevating the aesthetic of the modern home.</p>
          </div>
          <div className="image-gallery-mission">
            <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80" alt="Process" />
            <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80" alt="Chair" />
          </div>
        </div>
      </section>

      {/* ==================== 3. OUR CRAFTSMANSHIP SECTION ==================== */}
      <section className="bg-gray-section">
        <div className="section-container">
          <div>
            <img src="https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=800&q=80" alt="Craftsmanship" className="large-craft-img" />
          </div>
          <div className="text-block">
            <span className="section-tag">OUR CRAFTSMANSHIP</span>
            <h2>The precision of modern technology, the soul of hand-finishing.</h2>
            <p>Quality is not an accident; it is the result of intelligent effort. We partner with heritage workshops that share our obsession with detail. From the grade of our timber to the weight of our textiles, every element is scrutinized.</p>
            
            <div className="features-list">
              <div className="feature-item">
                <div className="feature-icon"><LuShieldCheck /></div>
                <div className="feature-text">
                  <h4>Ethically Sourced Materials</h4>
                  <p>We only work with suppliers who meet our rigorous standards for environmental and social responsibility.</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon"><LuAward /></div>
                <div className="feature-text">
                  <h4>Heirloom Quality</h4>
                  <p>Our products are engineered to last a lifetime, resisting trends in favor of timeless endurance.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 4. SUSTAINABILITY SECTION ==================== */}
      <section className="sustainability-section">
        <span className="section-tag">SUSTAINABILITY</span>
        <h2>Conscious creation for a lasting future.</h2>
        <p className="sub-title">We are committed to reducing our footprint at every stage of the lifecycle—from initial concept to final delivery.</p>
        
        <div className="cards-grid">
          {/* كارت 1 */}
          <div className="card">
            <div className="card-icon"><LuLeaf /></div>
            <div className="card-content">
              <h3>Low-Impact Materials</h3>
              <p>Prioritizing recycled, organic, and biodegradable components in our entire catalog.</p>
            </div>
          </div>
          {/* كارت 2 */}
          <div className="card">
            <div className="card-icon"><LuBox /></div>
            <div className="card-content">
              <h3>Plastic-Free Shipping</h3>
              <p>Our packaging is 100% recyclable and compostable, ensuring nothing ends up in a landfill.</p>
            </div>
          </div>
          {/* كارت 3 */}
          <div className="card">
            <div className="card-icon"><LuRefreshCw /></div>
            <div className="card-content">
              <h3>Circular Lifecycle</h3>
              <p>We offer repair services and buy-back programs to extend the life of every LUMINA piece.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default AboutUs;