import { useState } from "react";
import SpinTheBottle from "./components/SpinTheBottle";
import "./App.css";

function App() {
  return (
    <div className="app">
      <header>
        <h1>🍾 飲んで</h1>
        <p className="subtitle">Drinking games for your next party</p>
      </header>

      <main>
        <SpinTheBottle />
      </main>

      <footer>
        <p className="games-coming-soon">More games coming soon...</p>
      </footer>
    </div>
  );
}

export default App;
