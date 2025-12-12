import React from 'react';
import { Intro } from './components/Intro';
import { Portfolio } from './components/Portfolio';
import { Contact } from './components/Contact';

const App: React.FC = () => {
  return (
    <div className="bg-black min-h-screen text-white selection:bg-white selection:text-black">
      <Intro />
      {/* Spacer for the "Black Screen" transition effect */}
      <div className="h-[50vh] bg-black w-full" />
      <Portfolio />
      <Contact />
    </div>
  );
};

export default App;