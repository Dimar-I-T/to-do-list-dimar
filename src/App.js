import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './components/Landing.jsx';
import SignUp from './components/SignUp.jsx';
import Login from './components/Login.jsx';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <main className="main-content">
          <Routes>
            <Route path='/' element={<Landing />} />
            <Route path='/sign-up' element={<SignUp />} />
            <Route path='/login' element={<Login />} />
          </Routes>
        </main>

        <footer className="footer-class">
          <h3 style={{ color: "var(--text-2)" }}>
            © {new Date().getFullYear()} Dimar Tamara. All rights reserved.
          </h3>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;