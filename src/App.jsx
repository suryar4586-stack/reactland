import React from "react";
import Navbar from "./components/Navbar";
import Landing from "./components/Landing";
import Destination from "./components/Destination";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Landing />
      <Destination />
      <Footer />
    </>
  );
}

export default App;
