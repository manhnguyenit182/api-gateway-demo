import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';

function App() {
  const [userApiMsg, setUserApiMsg] = useState('');
  const [chatApiMsg, setChatApiMsg] = useState('');

  useEffect(() => {
    fetch('/user-api/')
      .then(res => res.text())
      .then(setUserApiMsg)
      .catch(() => setUserApiMsg('Error'));
    fetch('/chat-api/')
      .then(res => res.text())
      .then(setChatApiMsg)
      .catch(() => setChatApiMsg('Error'));
  }, []);

  return (
    <div style={{ fontFamily: 'sans-serif', padding: 32 }}>
      <h1>Hello from UI app!</h1>
      <div>
        <strong>User API response:</strong> <span>{userApiMsg}</span>
      </div>
      <div>
        <strong>Chat API response:</strong> <span>{chatApiMsg}</span>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
