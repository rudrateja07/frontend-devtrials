import "./Home.css";
import { useState } from "react";

import TopNavbar from "./TopNavbar";
import SideNavbar from "./SideNavbar";
import { motion } from "framer-motion";

import {
  FaCloudRain,
  FaShieldAlt,
  FaMoneyBillWave,
  FaExclamationTriangle,
  FaFileInvoiceDollar,
  FaWallet
} from "react-icons/fa";

function Home(){

  const [sidebarOpen,setSidebarOpen] = useState(false);

  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return(

    <div>

      <TopNavbar user={user} toggleSidebar={toggleSidebar}/>
      <SideNavbar open={sidebarOpen}/>

      <div className="home-page">

        {/* Weather Risk */}
       <motion.div
  className="feature-section"
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
  viewport={{ once: true }}
>

  <div className="feature-left">
    <h2>Weather Risk Monitoring</h2>

    <p>
      GigSuraksha monitors real-time weather conditions
      to detect disruptions that may affect gig workers.
    </p>

    <ul>
      <li>Rain Alert: High</li>
      <li>Expected Disruption: 2 hours</li>
      <li>Estimated Income Loss: ₹200</li>
    </ul>
  </div>

  <div className="feature-right">
    <FaCloudRain className="feature-icon"/>
  </div>

</motion.div>


        {/* Active Policy */}
        <div className="feature-section">

          <div className="feature-right">
            <FaShieldAlt className="feature-icon"/>
          </div>

          <div className="feature-left">
            <h2>Active Insurance Policy</h2>

            <p>
              Your weekly income protection policy ensures
              financial safety during unexpected disruptions.
            </p>

            <ul>
              <li>Coverage Amount: ₹1500</li>
              <li>Weekly Premium: ₹25</li>
              <li>Status: Active</li>
            </ul>
          </div>

        </div>


        {/* Earnings Protection */}
        <div className="feature-section">

          <div className="feature-left">
            <h2>Earnings Protection</h2>

            <p>
              GigSuraksha protects delivery partners from income loss
              during unexpected disruptions like heavy rain or pollution.
            </p>

            <ul>
              <li>Expected Weekly Income: ₹4500</li>
              <li>Protected Income: ₹1500</li>
              <li>Income Lost Today: ₹300</li>
            </ul>
          </div>

          <div className="feature-right">
            <FaMoneyBillWave className="feature-icon"/>
          </div>

        </div>


        {/* Disruption Alerts */}
        <div className="feature-section">

          <div className="feature-right">
            <FaExclamationTriangle className="feature-icon"/>
          </div>

          <div className="feature-left">
            <h2>Disruption Alerts</h2>

            <p>
              Real-time alerts notify workers about environmental
              or social disruptions affecting deliveries.
            </p>

            <ul>
              <li>Heavy Rain Detected</li>
              <li>Zone: Guntur</li>
              <li>Impact: Delivery Delay</li>
            </ul>
          </div>

        </div>


        {/* Claim Status */}
        <div className="feature-section">

          <div className="feature-left">
            <h2>Claim Status</h2>

            <p>
              Automatic claim processing ensures workers receive
              compensation quickly during disruptions.
            </p>

            <ul>
              <li>Rain Claim: Approved ₹250</li>
              <li>Flood Claim: Processing ₹180</li>
            </ul>
          </div>

          <div className="feature-right">
            <FaFileInvoiceDollar className="feature-icon"/>
          </div>

        </div>


        {/* Payout History */}
        <div className="feature-section">

          <div className="feature-right">
            <FaWallet className="feature-icon"/>
          </div>

          <div className="feature-left">
            <h2>Payout History</h2>

            <p>
              Track all compensation payouts received from
              GigSuraksha protection coverage.
            </p>

            <ul>
              <li>12 Mar – ₹300</li>
              <li>8 Mar – ₹150</li>
              <li>2 Mar – ₹500</li>
            </ul>
          </div>

        </div>

      </div>

    </div>

  )

}

export default Home;