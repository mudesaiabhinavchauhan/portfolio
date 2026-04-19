import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Projects from './pages/Projects';
import './App.css';

function App() {
  return (
    <HashRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
      <footer className="footer">
        <p>
          Built by <span className="footer-name">Mude Sai Abhinav Chauhan</span>
          &nbsp;·&nbsp; Computer Science & Engineering, Mahindra University
        </p>
      </footer>
    </HashRouter>
  );
}

export default App;
