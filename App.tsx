
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Header from "./components/Header";
import ListingPage from './pages/ListingPage';
import AddListingPage from './pages/AddListingPage';
import ChatPage from './pages/ChatPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import SettingsPage from './pages/SettingsPage';
import AdminPage from './pages/AdminPage';
import Spinner from './components/Spinner';
import { getUserById } from './services/mockApi';
import type { User } from './types';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const checkUser = async () => {
      const userId = localStorage.getItem('currentUserId');
      if (userId) {
        const user = await getUserById(userId);
        setCurrentUser(user || null);
      }
      setLoading(false);
    };
    checkUser();
  }, []);

  const handleLogin = (user: User) => {
    localStorage.setItem('currentUserId', user.id);
    setCurrentUser(user);
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUserId');
    setCurrentUser(null);
  };

  if (loading) {
    return <div className="h-screen flex items-center justify-center bg-gray-100"><Spinner /></div>;
  }

  return (
    <HashRouter>
      <div className="bg-gray-100 min-h-screen text-gray-800">
        <Header user={currentUser} />
        <main className="container mx-auto p-4 md:p-6">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/listing/:id" element={<ListingPage />} />
            
            {/* Guest Routes */}
            <Route path="/login" element={!currentUser ? <LoginPage onLogin={handleLogin} /> : <Navigate to="/" />} />
            <Route path="/signup" element={!currentUser ? <SignupPage /> : <Navigate to="/" />} />

            {/* Protected User Routes */}
            <Route path="/add" element={currentUser ? <AddListingPage currentUser={currentUser} /> : <Navigate to="/login" />} />
            <Route path="/chat/:chatId" element={currentUser ? <ChatPage currentUser={currentUser} /> : <Navigate to="/login" />} />
            <Route path="/settings" element={currentUser ? <SettingsPage user={currentUser} onLogout={handleLogout} /> : <Navigate to="/login" />} />
            
            {/* Protected Admin Route */}
            <Route path="/admin" element={currentUser?.role === 'admin' ? <AdminPage /> : <Navigate to="/" />} />

          </Routes>
        </main>
      </div>
    </HashRouter>
  );
};

export default App;
