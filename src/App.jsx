import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import './App.css'

import Home from './pages/Home';
import GameVersus from './pages/GameVersus';
import GameSolo from './pages/GameSolo';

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
              <GameSolo />
            //</PageWrapper>
          } />

          <Route 
            path="/GameVersus"
            element={
            //<PageWrapper>
              <GameVersus />
            //</PageWrapper>
          } />

        </Routes>
      </AnimatePresence>
    </>
  );
}

export default App