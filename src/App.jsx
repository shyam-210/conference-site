import { useState, useEffect } from 'react';
import CollegeHeader from './components/CollegeHeader';
import TabNavigation from './components/TabNavigation';
import TabContent from './components/TabContent';
import Hero from './components/Hero';
import About from './components/About';
import Topics from './components/Topics';
import Timeline from './components/Timeline';
import Registration from './components/Registration';
import AdvisoryBoard from './components/AdvisoryBoard';
import Venue from './components/Venue';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  const tabs = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'topics', label: 'Topics' },
    { id: 'timeline', label: 'Dates' },
    { id: 'registration', label: 'Registration' },
    { id: 'advisory', label: 'Advisory Board' },
    { id: 'venue', label: 'Venue' }
  ];

  // Scroll to top when tab changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const renderTabContent = () => {
    switch (activeTab) {
      case 'home':
        return <Hero />;
      case 'about':
        return <About />;
      case 'topics':
        return <Topics />;
      case 'timeline':
        return <Timeline />;
      case 'registration':
        return <Registration />;
      case 'advisory':
        return <AdvisoryBoard />;
      case 'venue':
        return <Venue />;
      default:
        return <Hero />;
    }
  };

  return (
    <div className="App">
      <CollegeHeader />
      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} tabs={tabs} />
      <TabContent key={activeTab}>
        {renderTabContent()}
      </TabContent>
      <Footer />
    </div>
  );
}

export default App;
