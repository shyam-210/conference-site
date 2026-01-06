import Navbar from './components/Navbar';
import CollegeHeader from './components/CollegeHeader';
import Hero from './components/Hero';
import About from './components/About';
import Topics from './components/Topics';
import Timeline from './components/Timeline';
import Registration from './components/Registration';
import Venue from './components/Venue';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <CollegeHeader />
      <Navbar />
      <Hero />
      <About />
      <Topics />
      <Timeline />
      <Registration />
      <Venue />
      <Footer />
    </div>
  );
}

export default App;
