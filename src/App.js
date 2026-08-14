import React from "react";
import './App.css';
import AppHeader from "./components/AppHeader";
import ProductValidation from "./components/productValidation";

const title = "Product Validation";

function App() {
  return (
    <div>
      <AppHeader title={title} />
      <div className="layout-row justify-content-center mt-50">
        <ProductValidation />
      </div>
    </div>
  );
}

export default App;
