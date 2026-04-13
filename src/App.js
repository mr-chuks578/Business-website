import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './Component/Header';
import Home from './page/Home'
import About from './page/About'
import Gallery from './page/Gallery'
import Contact from './page/Contact'
import Footer from './Component/Footer';
import User from './page/User';
import Form from './page/Form';

function App() {
  return (
    <div>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/gallery' element={<Gallery />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/user' element={<User />} />
          <Route path='/form' element={<Form />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
