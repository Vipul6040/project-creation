import Hero from './components/Hero';
import UIUXSection from './components/UIUXSection';
import FrontendSection from './components/FrontendSection';
import Portfolio from './components/Portfolio';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <UIUXSection />
      <FrontendSection />
      <Portfolio />
      <Footer />
    </div>
  );
}

export default App;
