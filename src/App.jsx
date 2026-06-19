import Navbar from "./components/Navbar/Navbar";
import Home from "./pages/Home/Home";
import Features from "./components/Features/Features";
import Products from "./components/Products/Products";

function App() {
  return (
    <>
      <h1>Docker CI/CD Working</h1>
      <Navbar />
      <Home />
      <Features />
      <Products />
    </>
  );
}

export default App;
