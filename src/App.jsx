import Header from './Header.jsx'
import Footer from './Footer.jsx'
import Card from './Card/Card.jsx'

import heroImage from "./assets/hero.png";
import profileImage from "./assets/profile.jpg";

function App() {
  return(
    <>
      <Header/>

      <Card
        cardImage={heroImage}
        cardTitle={"Ruthhhs"}
        cardDesc={"Hellow, I'm learning React!"}
      />

      <Card
        cardImage={profileImage}
        cardTitle={"Ruth Septriana"}
        cardDesc={"Hi, I'm the real Ruthhhs"}
      />

      <Card />

      <Footer/>
    </>
  );
}

export default App
