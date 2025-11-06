import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
// import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import HeaderComponent from "./components/HeaderComponent";
import FooterComponent from "./components/FooterComponent";
import ListProdukComponent from "./components/ListProdukComponent";
import AddProdukComponent from "./components/AddProdukComponent";
import UpdateProdukComponent from "./components/UpdateProdukComponent";
// import DeleteprodukComponent from "./components/DeleteprodukComponent";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Router>
        <div className="d-flex flex-column min-vh-100">
          <HeaderComponent></HeaderComponent>
          {/* <ListProdukComponent></ListProdukComponent> */}
          <div className="flex-grow-1">
            <Routes>
              <Route path="/tambah-produk" element={<AddProdukComponent />} />
              <Route path="/list-produk" element={<ListProdukComponent />} />
              <Route
                path="/update-produk/:id"
                element={<UpdateProdukComponent />}
              />
              {/* <Route
                path="/hapus-produk/:id"
                element={<DeleteprodukComponent />}
              /> */}
            </Routes>
          </div>
          <FooterComponent></FooterComponent>
        </div>
      </Router>
    </>
  );
}

export default App;
