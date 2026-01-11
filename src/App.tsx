import Hero from './components/Hero';
import Work from './components/Work';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Certificates from './components/Certificates';

function App() {
  return (
    <main className="main-content">
      <Hero />
      <div className="container" style={{ margin: '0 auto' }}>
        <div className="section-container">
          <Work />
        </div>
        <div className="section-container">
          <Skills />
        </div>
        <div className="section-container">
          <Certificates />
        </div>
        <div className="section-container">
          <Contact />
        </div>
        <Footer />
      </div>
    </main>
  );
}

export default App;
