import "./App.css";
import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Nav from "./Nav";
import Hero from "./Hero";
import About from "./About";
import Trip from "./Trip";
import Service from "./Service";
import Gallery from "./Gallery";
import Team from "./Team";
import Review from "./Review";
import Blog from "./Blog";
import Form from "./Form";
import Footer from "./Footer";
import ScrollTop from "./ScrollTop";


export default function App() {
 
  return (
    <div>
     <Nav />
     <Hero/>
     <About/> 
     <Trip/>
     <Service/>
     <Gallery/>
     <Team/>
     <Review/>
     <Blog/>
     <Form/>
     <Footer/>
     <ScrollTop/>


    </div>
  );
}


