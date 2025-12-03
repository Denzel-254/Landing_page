import "./App.css";
import BusinessCard from "./Components/BusinessCard";
import Navbar from "./Components/Navbar";
import Toggler from "./Components/Toggler";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-30 px-5">
                <BusinessCard
                  image="/de.jpg"
                  name="Denzel Ochieng"
                  title="Full-Stack Developer"
                  phone="+254712345678"
                />

                <BusinessCard
                  image="/lucy.jpg"
                  name="Lucy Wairimu"
                  title="Project Manager"
                  phone="+254712345678"
                />

                <BusinessCard
                  image="/de.jpg"
                  name="Benrone Nyakau"
                  title="Front-End Developer"
                  phone="+254712345678"
                />
              </div>
            </>
          }
        />
        <Route path="/toggler" element={<Toggler />} />
      </Routes>
    </>
  );
}

export default App;
