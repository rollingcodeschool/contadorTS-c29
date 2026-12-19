import Contador from "./components/Contador";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Teoria from "./components/Teoria";

function App() {
  const comision= 'web 29';
  const modulo = 2

  return (
    <>
      <Navbar></Navbar>
      <main className="container my-4">
        <Teoria comisionProps={comision} moduloProps={modulo} ></Teoria>
        <Contador></Contador>
      </main>
      <Footer />
      {/* <Footer></Footer> */}
    </>
  );
}

export default App;
