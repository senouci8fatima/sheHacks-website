import React from 'react';
import Header from './components/Header';
import Banner from './components/Banner';
import Tagline from './components/tagline';
import Description from './components/Description';
import EventDetails from './components/EventDetails';
import RegisterButton from './components/RegisterButton';
import Agenda from './components/Agenda';
import Ctf from './components/Ctf';
import AuthorsMentors from './components/AuthorsMentors';
import Mentors from './components/Mentors';
import Authors from './components/Authors';
import Sponsors from './components/Sponsors';
import Footer from './components/Footer';
import About from './components/About';


function App() {
  return (
    <div className="App">
      <Header />
      <Banner />
      <Tagline />
      <Description />
      <EventDetails />
      <RegisterButton />
      <About />  
      <Agenda />
      <Ctf />
      <AuthorsMentors />
      <Mentors />
      <Authors />
      <Sponsors />
      <Footer />
    </div>
  );
}

export default App;
