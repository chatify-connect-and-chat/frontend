// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Register from './pages/Register';
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import ChatPage from './pages/ChatPage';
import SearchPage from './pages/SearchPage';
import NotificationsPage from './pages/NotificationsPage';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/register" element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route path="/forgotPassword" element={<ForgotPassword />} />
        <Route path="/:username/chatPage" element={<ChatPage />} />
        <Route path='/search' element={<SearchPage />}></Route>
        <Route  path='notifications' element={<NotificationsPage />}/>
      </Routes>
    </Router>
  );
};

export default App;
