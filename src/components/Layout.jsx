import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollProgress from './ScrollProgress';
import RouteCurtain from './RouteCurtain';
import { ease } from './motion/ease';

export default function Layout() {
  const { pathname } = useLocation();

  return (
    <div className="sl flex flex-col min-h-screen relative" style={{ paddingTop: 'var(--nav-h)' }}>
      <ScrollProgress />
      <RouteCurtain />
      <Navbar />
      <main className="flex-grow w-full relative">
        {/* Keyed by route so each page fades up from under the curtain. */}
        <motion.div
          key={pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: ease.power3Out, delay: 0.2 }}
        >
          <Outlet />
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}
