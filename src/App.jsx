import "./App.css";
import BusinessCard from "./Components/BusinessCard";
import Navbar from "./Components/Navbar";
import Toggler from "./Components/Toggler";
import ProfileCard from "./Components/ProfileCard";
import MenuItems from "./Components/MenuItems";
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
        <Route
          path="/menu-items"
          element={
            <>
              <div className=" mt-30 pl-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                <MenuItems
                  title="Pilau Chicken"
                  description="Spiced aromatic rice served with tender grilled chicken, fresh kachumbari, and house salad."
                  image="/chicken.jpg"
                  price={350}
                  buttonText="Order Now"
                />

                <MenuItems
                  title="Pilau Nyama"
                  description="Traditional Swahili pilau cooked with soft beef strips, rich spices, and a side of kachumbari."
                  image="/pilau.jpeg"
                  price={400}
                  buttonText="Order Now"
                />

                <MenuItems
                  title="Classic House Coffee"
                  description="Rich, smooth, freshly brewed coffee made from premium roasted beans."
                  image="/coffee.jpg"
                  price={180}
                  buttonText="Order Now"
                />

                <MenuItems
                  title="Classic Mojito"
                  description="Refreshing blend of mint, lime, and sugar, served chilled with crushed ice.
"
                  image="/mojjito.jpg"
                  price={250}
                  buttonText="Order Now"
                />

                <MenuItems
                  title="Beef Stew"
                  description="Slow-cooked beef in rich tomato gravy, served with your choice of rice, chapati, or ugali."
                  image="choma.jpeg"
                  price={300}
                  buttonText="Order Now"
                />

                <MenuItems
                  title="Fish Fillet"
                  description="Crispy golden fish fillet served with tartar sauce and a lemon wedge."
                  image="/fish.jpg"
                  price={450}
                  buttonText="Order Now"
                />
              </div>
            </>
          }
        />
        <Route
          path="/profile-card"
          element={
            <>
              <div className="bg-gray-200 h-screen flex items-center justify-center mt-5">
                <ProfileCard />
              </div>
            </>
          }
        />
      </Routes>
    </>
  );
}

export default App;
