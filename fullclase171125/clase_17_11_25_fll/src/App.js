import logo from './logo.svg';
import './App.css';
import {BrowserRouter  as Router, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import NavbarPanelControl from './Pages/Components/navbar';


function App() {
  return (
    <Router>
      <Routes>
      <Route path='/22' element={<Home/>}></Route>
      <Route path='/' element={<NavbarPanelControl/>}></Route>
      </Routes>
    </Router>
  );
}

export default App;
