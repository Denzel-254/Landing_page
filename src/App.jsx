import "./App.css";
import BusinessCard from "./Components/BusinessCard";

function App() {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 py-10 px-5">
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
  );
}

export default App;
