import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ChatsRoute from './routes/chats';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/chats" element={<ChatsRoute />} />
        <Route path="/" element={<Navigate to="/chats" replace />} />
        <Route path="*" element={<Navigate to="/chats" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;