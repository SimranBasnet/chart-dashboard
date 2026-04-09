import AreaChart from "../components/AreaChart";
import BarChart from "../components/BarChart";
import PieChart from "../components/PieChart";
import LineChart from "../components/LineChart";
import { useState } from "react";
import BubbleChart from "../components/BubbleChart";
import Doughnut from "../components/Doughnut";
import MixedChart from "../components/MixedChart";
import PolaArtrChart from "../components/PolarAreaChart";
import RadarChart from "../components/RadarChart";
import { ScatterChart } from "lucide-react";

export default function Dashboard() {
  const toggleMenu = () => {
    const links = document.getElementById('navLinks');
    if (links) links.classList.toggle('active');
  };

  return (
    <div style={{ paddingTop: '80px' }}>
      <nav className="nav">
        <div className="container">
          <h1>DASHBOARD</h1>
          <div className="links" id="navLinks">
            <a className="a" href="#">Login</a>
            <a className="a" href="#">Back</a>
          </div>
          <div className="hamburger" onClick={toggleMenu}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem', padding: '2rem' }}>
        <AreaChart />
        <BarChart />
        <BubbleChart/>
        <Doughnut/>
        <LineChart />
        <MixedChart/>
        <PieChart />
        <PolaArtrChart/>
        <RadarChart/>
        <ScatterChart/>
      </div>
    </div>
  );
}
