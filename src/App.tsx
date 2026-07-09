import { useState } from 'react';
import Home from './Home.tsx';
import About from './About.tsx';
import Contact from './Contact.tsx';

export default function App() {
  const [route, setRoute] = useState('work');

  return (
    <>
      {route === 'work' && <Home setRoute={setRoute} />}
      {route === 'about' && <About setRoute={setRoute} />}
      {route === 'contact' && <Contact setRoute={setRoute} />}
    </>
  );
}
