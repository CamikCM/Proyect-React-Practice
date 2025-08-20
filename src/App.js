
import './App.css';
import './components/header/Header.css';
import './components/form/Form.css';
import Section from './components/section/Section';
import Formulario from './components/form/Form';
import Header from './components/header/Header';
import Footer from './components/footer/Footer';




function App() {
  return (
    <div className="App" >
      
      <Header title='Usuarios'/>
      <Section />
      <Formulario />
      <Footer />
      
    </div>
    
  );
}

export default App;
