import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header.jsx";
import ChatBot from "./pages/ChatBot/ChatBot.jsx";
import Home from "./pages/Home/Home.jsx";
import Services from "./pages/Services/Services.jsx";
import About from "./pages/About/About.jsx";
import Team from "./pages/Team/Team.jsx";
import Contacts from "./pages/Contacts/Contacts.jsx";
import Footer from "./components/Footer/Footer.jsx";
import { useState, useEffect } from "react";

function SMMRedirect() {
  useEffect(() => {
    window.location.href = "/Smm.html";
  }, []);
  return null;
}

export default function App() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <BrowserRouter>
      <Header onChatOpen={() => setChatOpen(true)} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/smm" element={<SMMRedirect />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/team" element={<Team />} />
        <Route path="/contacts" element={<Contacts />} />
      </Routes>
      <ChatBot open={chatOpen} onClose={() => setChatOpen(false)} />
      <Footer />
    </BrowserRouter>
  );
}