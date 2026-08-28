import Header from "./components/Header";
import Main from "./components/Main";
import Footer from "./components/Footer";
import Sobre from "./components/Sobre";
import Lista from "./components/Lista";
import NotFound from "./components/NotFound";

import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Main />}/>  
        <Route path="/sobre" element={<Sobre />}/>
        <Route path="/lista" element={<Lista />}/> 
        <Route path="*" element={<NotFound />}/>  
      </Routes>

      <Footer />
    </>
  );
}

export default App;