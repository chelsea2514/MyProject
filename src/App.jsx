import Header from "./components/Header";
import Hero from "./components/Hero";
import Products from "./components/Products";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main>
        <Hero />
        <Products />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
