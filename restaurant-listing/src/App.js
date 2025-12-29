import './App.css';
import Footer from './Components/Footer/Footer';
import Header from './Components/Header/Header';
import Allrestuarants from './Components/Allrestuarants/Allrestuarants';
import { Route, Routes } from 'react-router-dom';
import ViewRestuarant from './Components/ViewRestuarant';


function App() {
  return (
    <>
      <header>
        <Header/>
      </header> 
      <section>
        <Routes>
          <Route path='/' element={<Allrestuarants/>}/>
          <Route path='/restaurant/:id' element={<ViewRestuarant/>}/>
           
        </Routes>
      </section>
      
      <footer>
        <Footer/>
      </footer>
    </>
  );
}

export default App;
