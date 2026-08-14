import React, {useState} from "react";
import "./index.css";

function ProductValidation () {


  return (
    <div className="layout-column justify-contents-center align-items-center">
      <section className="card pa-50">
        <form className="layout-column" noValidate>
          <label>
            <input
              type="text"
              onInput={null}
              onBlur={null}
              data-testid="name-input"
              className={`white large outlined`}
              placeholder="Product name"
            />
            <p className="error-text form-hint" data-testid="name-input-error">
            </p>
          </label>
          <label>
            <input
              type="number"
              data-testid="quantity-input"
              onInput={null}
              onBlur={null}
              className={`white large outlined`}
              placeholder="Quantity"
            />
            <p className="error-text form-hint" data-testid="quantity-input-error">
            </p>
          </label>
          <button className="mt-50" type="submit" data-testid="submit-button">
            Submit
          </button>
        </form>
      </section>
    </div>
  );
}

export default ProductValidation;