import { useState } from 'react';
import ProductList from './ProductList';
import AboutUs from './AboutUs';
import './App.css';

export default function App() {
  const [showProductList, setShowProductList] = useState(false);

  return showProductList ? (
    <ProductList onHomeClick={() => setShowProductList(false)} />
  ) : (
    <main className="landing-page">
      <div className="background-image" aria-hidden="true" />
      <div className="landing-content">
        <section className="landing-intro">
          <p className="eyebrow">A little nature, every day</p>
          <h1>Welcome to<br /><span>Paradise Nursery</span></h1>
          <div className="divider" />
          <p className="tagline">Where green meets serenity.</p>
          <button className="get-started-button" onClick={() => setShowProductList(true)}>
            Get Started <span aria-hidden="true">→</span>
          </button>
        </section>
        <AboutUs />
      </div>
    </main>
  );
}
