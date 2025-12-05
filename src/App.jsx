import { ShopProvider } from './context/ShopContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ShopSection from './components/ShopSection';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <ShopProvider>
      <div className="app">
        <Navbar />
        <main>
          <div id="home">
            <Hero />
          </div>
          <ShopSection />
        </main>
        <Footer />
        <CartDrawer />
      </div>
    </ShopProvider>
  );
}

export default App;

