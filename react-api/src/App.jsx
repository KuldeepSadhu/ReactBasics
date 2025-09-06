import Header from "./components/Header";
import Footer from "./components/Footer";
import Outlet from "./components/outlet";
function App() {
  return (
    <div className="plex-app-bg">
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}

export default App;
