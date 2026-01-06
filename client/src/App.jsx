import { motion, AnimatePresence } from 'framer-motion';
import { ErrorBoundary } from './components';
import Canvas from './canvas';
import Customizer from './pages/Customizer';
import Home from './pages/Home';

function App() {
  return (
    <ErrorBoundary>
      <main className="app transition-all ease-in">
        <Home />
        <Canvas />
        <Customizer />
      </main>
    </ErrorBoundary>
  )
}

export default App
