import { useEffect } from 'react';
import { useRouter } from './router/useRouter';
import { Navbar } from './components/Navbar';
import { Hero } from './components/hero/Hero';
import { CompanyIntro } from './components/sections/CompanyIntro';
import { FeaturedProducts } from './components/sections/FeaturedProducts';
import { ServicesOverview } from './components/sections/ServicesOverview';
import { AboutPreview } from './components/sections/AboutPreview';
import { CustomersPreview } from './components/sections/CustomersPreview';
import { ContactTeaser } from './components/sections/ContactTeaser';
import { Footer } from './components/Footer';
import { ProductsPage } from './components/products/ProductsPage';
import { ProductDetailPage } from './components/products/ProductDetailPage';
import { AboutPage } from './components/about/AboutPage';
import { ServicesPage } from './components/services/ServicesPage';
import { ContactPage } from './components/contact/ContactPage';

export function App() {
  const { route, navigate } = useRouter();

  // Handle hash scrolling on homepage mount or route change
  useEffect(() => {
    if (route.type === 'home') {
      document.title = 'APP Group | Scientific & Laboratory Equipment';
      if (window.location.hash) {
        const id = window.location.hash.replace('#', '');
        const el = document.getElementById(id);
        if (el) {
          setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 50);
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }, [route]);

  const currentPath =
    route.type === 'home'
      ? '/'
      : route.type === 'about'
      ? '/about'
      : route.type === 'services'
      ? '/services'
      : route.type === 'contact'
      ? '/contact'
      : route.type === 'products'
      ? '/products'
      : `/products/${route.slug}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] selection:bg-[#49B8D6]/30 selection:text-[#102A43]">
      {/* Top Fixed Navigation Bar */}
      <Navbar currentPath={currentPath} onNavigate={navigate} />

      {/* Main Routed Page Content */}
      <main id="main-content" className="flex-1">
        {route.type === 'home' && (
          <>
            <Hero
              onExploreProducts={() => navigate('/products')}
              onContact={() => navigate('/contact')}
            />
            <CompanyIntro />
            <FeaturedProducts onNavigate={navigate} />
            <ServicesOverview onNavigate={navigate} />
            <AboutPreview onNavigate={navigate} />
            <CustomersPreview />
            <ContactTeaser onNavigate={navigate} />
          </>
        )}

        {route.type === 'about' && <AboutPage onNavigate={navigate} />}

        {route.type === 'services' && <ServicesPage onNavigate={navigate} />}

        {route.type === 'contact' && <ContactPage onNavigate={navigate} />}

        {route.type === 'products' && (
          <ProductsPage
            initialCategory={route.category}
            initialQuery={route.query}
            onNavigate={navigate}
          />
        )}

        {route.type === 'product-detail' && (
          <ProductDetailPage slug={route.slug} onNavigate={navigate} />
        )}
      </main>

      {/* Illumination Beam Footer */}
      <Footer onNavigate={navigate} />
    </div>
  );
}

export default App;
