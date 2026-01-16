import React from 'react';
import { IoSunnyOutline, IoLanguageOutline, IoSearchOutline } from "react-icons/io5";
import { FaGithub } from "react-icons/fa";
import UtilityButton from './UtilityButton';
import './App.css';

function App() {
  return (
    <div className="main-container">
      
      {/* SECTION 1: NAVBAR */}
      <nav className="navbar-section">
        {/* Logo and Version */}
        <div className="nav-logo-area">
          <img src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" alt="logo" />
          <span>v19.2</span>
        </div>

        {/* Search Bar */}
        <div className="nav-search-area">
          <div className="search-input-wrapper">
             <IoSearchOutline className="search-icon-inside" />
             <input type="text" placeholder="Search..." />
             <div className="search-shortcut"><span>Ctrl</span><span>K</span></div>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="nav-links-area">
          <a href="#">Learn</a>
          <a href="#">Reference</a>
          <a href="#">Community</a>
          <a href="#">Blog</a>
        </div>

        {/* Right Side Icons */}
        <div className="nav-icons">
          <IoSunnyOutline className="icon" />
          <IoLanguageOutline className="icon" />
          <FaGithub className="icon" />
        </div>
      </nav>

      {/* SECTION 2: HERO (Main Heading) */}
      <header className="hero-section">
        <img src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" className="hero-logo" alt="react" />
        <h1>React</h1>
        <p>The library for web and native user interfaces</p>
        <div className="hero-btns">
          <button className="blue-btn">Learn React</button>
          <button className="outline-btn">API Reference</button>
        </div>
      </header>

      {/* SECTION 3: CARDS (Core Concepts - 3+2 Balanced Layout) */}
      <section className="cards-section">
        <h2 className="section-title">Core Concepts</h2>
        <div className="cards-container">
          
          {/* Card 1: jsx */}
          <div className="item-card">
            <div className="code-preview-box">
              <code>{`const element = <h1>Hello!</h1>;`}</code>
            </div>
            <div className="item-info">
              <h3>jsx</h3>
              <p>JSX is a syntax extension for JavaScript that allows you to write HTML-like structures directly within your code, making components highly readable and expressive.</p>
              <UtilityButton text="Read More" />
            </div>
          </div>

          {/* Card 2: state */}
          <div className="item-card">
            <div className="code-preview-box">
              <code>{`const [state, setState] = useState();`}</code>
            </div>
            <div className="item-info">
              <h3>state</h3>
              <p>State is a built-in React object used to contain data or information about the component. It allows React to re-render the UI dynamically whenever data updates.</p>
              <UtilityButton text="Read More" />
            </div>
          </div>

          {/* Card 3: props */}
          <div className="item-card">
            <div className="code-preview-box">
              <code>{`<Component name="Dua" />`}</code>
            </div>
            <div className="item-info">
              <h3>props</h3>
              <p>Props (short for properties) are used to pass data from parent to child components, enabling the creation of reusable, modular, and dynamic UI elements.</p>
              <UtilityButton text="Read More" />
            </div>
          </div>

          {/* Card 4: reconcilation */}
          <div className="item-card">
            <div className="code-preview-box">
              <code>{`// Virtual DOM Diffing Algorithm`}</code>
            </div>
            <div className="item-info">
              <h3>reconcilation</h3>
              <p>Reconciliation is React's smart algorithm that compares Virtual DOM trees to efficiently update only the specific parts of the actual DOM that have changed.</p>
              <UtilityButton text="Read More" />
            </div>
          </div>

          {/* Card 5: single page application */}
          <div className="item-card">
            <div className="code-preview-box">
              <code>{`import { BrowserRouter } from 'router';`}</code>
            </div>
            <div className="item-info">
              <h3>single page application</h3>
              <p>SPAs provide a seamless user experience by loading a single page and dynamically updating content as the user interacts, without requiring full page reloads.</p>
              <UtilityButton text="Read More" />
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 4: FOOTER */}
     {/* SECTION 4: FOOTER */}
<footer className="footer-section">
  <div className="footer-container">
    <div className="footer-grid">
      
      {/* Column 1: Links */}
      <div className="footer-col">
        <h4>Resources</h4>
        <ul>
          <li><a href="#">Docs</a></li>
          <li><a href="#">Tutorials</a></li>
          <li><a href="#">Blog</a></li>
        </ul>
      </div>

      {/* Column 2: Community */}
      <div className="footer-col">
        <h4>Community</h4>
        <ul>
          <li><a href="#">GitHub</a></li>
          <li><a href="#">Discord</a></li>
          <li><a href="#">Stack Overflow</a></li>
        </ul>
      </div>

      {/* Column 3: Legal */}
      <div className="footer-col">
        <h4>Social</h4>
        <ul>
          <li><a href="#">Twitter</a></li>
          <li><a href="#">LinkedIn</a></li>
        </ul>
      </div>
    </div>

    <div className="footer-bottom">
      <hr />
      <p>© 2026 Dua's Assignment | Built with React</p>
    </div>
  </div>
</footer>
    </div>
  );
}

export default App;