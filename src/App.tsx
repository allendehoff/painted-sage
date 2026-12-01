import Header from './components/Header/Header.tsx';
import Footer from './components/Footer/Footer.tsx';
import HomePage from './pages/HomePage.tsx';
// TODO: Testimonials page is hidden until real stories are ready — uncomment to turn it back on.
// import TestimonialsPage from './pages/TestimonialsPage.tsx';
import { useRoute } from './routing/useRoute.ts';

/**
 * The whole site: the same header and footer on every page, with the
 * current page in between. Which page shows is decided by the address
 * (see src/routing/useRoute.ts).
 */
export default function App() {
  const route = useRoute();

  return (
    <>
      <Header currentRoute={route} />
      <main>
        {route === 'home' && <HomePage />}
        {/* TODO: uncomment when the Testimonials page is ready (see the import above) */}
        {/* {route === 'testimonials' && <TestimonialsPage />} */}
      </main>
      <Footer />
    </>
  );
}
