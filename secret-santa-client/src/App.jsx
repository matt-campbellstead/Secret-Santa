import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import HomePage from './homePage';
import MySecretSantaPage from './mySecretSanta';
import SignInPage from './signIn';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/my-secret-santa" element={<MySecretSantaPage />} />
        <Route path="/sign-in" element={<SignInPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
