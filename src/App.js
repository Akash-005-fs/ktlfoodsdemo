import './App.css';
import Home from './pages/Home';
import Contact from './pages/Contact';
import About from './pages/About';
import Products from './pages/Products';
import { Routes, Route} from 'react-router-dom';

function App() {
  return (
    <div className="App">
     


     
      <Routes>
      
        <Route path="/" element={<Home />} />
  
       
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
      </Routes>





    </div>
  );
}

export default App;
