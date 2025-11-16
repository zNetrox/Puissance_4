import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import './App.css'

import Home from './pages/Home';
import Game from './pages/GameVersus';

function App() {
  const location = useLocation();

  return (
    <>
      <AnimatePresence mode="wait">

        <Routes location={location} key={location.pathname}>

          {/* sur les paths ... faire ... */}
          <Route
            path="/"
            element={
            //<PageWrapper>
              <Home />
            //</PageWrapper>
          } />

          <Route 
            path="/GameSolo"
            element={
            //<PageWrapper>
              <Game />
            //</PageWrapper>
          } />

          <Route 
            path="/GameVersus"
            element={
            //<PageWrapper>
              <Game />
            //</PageWrapper>
          } />

        </Routes>
      </AnimatePresence>
    </>
  );
}

export default App
