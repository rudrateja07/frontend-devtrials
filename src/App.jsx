import { Routes, Route } from "react-router-dom";

import TopNavbar from "./components/TopNavbar";
import Footer from "./components/Footer";

import Section1 from "./loginpage/section1";
import Section2 from "./loginpage/section2";
import Section3 from "./loginpage/section3";
import Section4 from "./loginpage/section4";
import Section5 from "./loginpage/section5";
import Section6 from "./loginpage/section6";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Home from "./customerDashboard/Home";

function App() {

  return (

    <Routes>

      {/* Landing Page */}
      <Route
path="/"
element={
<>
<TopNavbar />
<Section1 />
<Section2 />
<Section3 />
<Section4 />
<Section5 />
<Section6 />
<Footer />
</>
}
/>


      {/* Login Page */}
      <Route
        path="/login"
        element={
          <>
            <TopNavbar />
            <Login />
            <Footer />
          </>
        }
      />

      {/* Register Page */}
      <Route
        path="/register"
        element={
          <>
            <TopNavbar />
            <Register />
            <Footer />
          </>
        }
      />

      {/* Customer Dashboard */}
      <Route
        path="/customer/home"
        element={<Home />}
      />

    </Routes>

  );

}

export default App;