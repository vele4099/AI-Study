import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import StudyPage from './pages/StudyPage.jsx';
import Auth from './pages/Auth.jsx';
import api, { errorMessage } from './api.js';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [guestCards, setGuestCards] = useState([
    { _id: 'sample1', word: 'Polymorphism', definition: 'The ability of different classes to respond to the same message in distinct ways.' },
    { _id: 'sample2', word: 'Encapsulation', definition: 'Bundling data and methods that operate on that data within a single unit.' }
  ]);
  useEffect(() => {
    let active = true;
    api.get('/auth/me').then(({ data }) => { if (active) setUser(data); })
      .catch(err => { if (active && err.response?.status !== 401) setError(errorMessage(err)); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  function handleLogin(account) {
    setUser(account);
    setError('');
    setActivePage('home');
  }

  async function handleLogout() {
    try {
      if (!user.guest) await api.post('/auth/logout');
      setUser(null);
      setGuestCards([]);
      setError('');
      setActivePage('home');
    } catch (err) { setError(errorMessage(err)); }
  }

  function sessionExpired() {
    setUser(null);
    setActivePage('home');
    setError('Your session expired. Please sign in again.');
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#0b0f19', color: '#f8fafc' }}>
      {error && <p role="alert" style={{ textAlign: 'center', color: '#fca5a5' }}>{error}</p>}
      {loading ? <p style={{ textAlign: 'center' }}>Checking your session...</p> : !user ? (
        <Auth onLogin={handleLogin} />
      ) : (
        <>
          <Navbar activePage={activePage} setActivePage={setActivePage} onLogout={handleLogout} />
          {activePage === 'home' && <HomePage onNavigateToStudy={() => setActivePage('study')} />}
          {activePage === 'study' && <StudyPage key={user.id || 'guest'} user={user} guestCards={guestCards} setGuestCards={setGuestCards} onSessionExpired={sessionExpired} />}
          {activePage === 'auth' && <main style={{ maxWidth: '680px', margin: '40px auto', padding: '16px' }}>
            <h2>Account</h2>
            <p>Username: {user.username}</p>
            {user.guest ? <p>Guest cards are temporary and are not saved to MongoDB.</p> : <p>Email: {user.email}</p>}
            <button onClick={handleLogout}>Sign Out</button>
          </main>}
        </>
      )}
      <Footer />
    </div>
  );
}
