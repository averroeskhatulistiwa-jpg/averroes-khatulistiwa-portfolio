import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollToTop from './ScrollToTop'
import SmoothScroll from './SmoothScroll'
import CursorFollower from './CursorFollower'
import { EASE_OUT } from '../lib/motion'

export default function Layout() {
  const { pathname } = useLocation()
  const reduce = useReducedMotion()

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <SmoothScroll />
      <ScrollToTop />
      <CursorFollower />
      <Navbar />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={pathname}
          className="flex-1"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>
      <Footer />
    </div>
  )
}
