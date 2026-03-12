import "./App.css";
import BottomBar from "./components/BottomBar";
import BurgerMenu from "./components/BurgerMenu";

function App() {
  return (
    <div className="app">

      {/* Barra fija abajo */}
      <BottomBar />
      <BurgerMenu />
    </div>
  );
}

export default App;
