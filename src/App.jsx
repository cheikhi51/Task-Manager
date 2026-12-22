import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Landingpage from './Landingpage';
import UserDashboard from './components/UserDashboard';
import Login from './components/Login';
import Signup from './components/Signup';
import NoPage from './components/Nopage';
import './App.css';

function App() {
  const [authToken, setAuthToken] = useState(() => localStorage.getItem('jwtToken'));
  const toDashboard = <Navigate to="/UserDashboard" replace />;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landingpage />} />
        <Route
          path="/UserDashboard"
          element={authToken ? <UserDashboard setAuthToken={setAuthToken} /> : <Navigate to="/login" replace />}
        />
        <Route path="/login" element={authToken ? toDashboard : <Login setAuthToken={setAuthToken} />} />
        <Route path="/signup" element={authToken ? toDashboard : <Signup />} />
        <Route path="*" element={<NoPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
