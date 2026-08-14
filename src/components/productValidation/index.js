import React, {useState} from "react";
import "./index.css";

function ProductValidation () {
const [product, setProduct]=useState({
  name:"",
  quantity:""
})

const [errors, setErrors]=useState({})

const handleChange = (e) => {
  const {name, value} = e.target

  setProduct((prev)=>({...prev, [name]:value}))
}

const validate = () => {
  const newErrors = {}
  if(!product.name.trim()){
    newErrors.name="Product is requires"
  }
  if(!product.quantity){
    newErrors.quantity="Quantity is required"
  }

  setErrors(newErrors)
  return Object.keys(newErrors).length===0
}

const handleSubmit = (e) =>{
  e.preventDefault()
  if(validate){
    console.log("Product submitted successfully")
  }
}

  return (
    <div className="layout-column justify-contents-center align-items-center">
      <section className="card pa-50">
        <form className="layout-column" noValidate onSubmit={handleSubmit}>
          <label>
            <input
              type="text"
              onInput={null}
              onBlur={null}
              data-testid="name-input"
              className={`white large outlined`}
              placeholder="Product name"
            />
            {errors.name && <p className="error-text form-hint" data-testid="name-input-error">{errors.name}
            </p>}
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
            {errors.quantity && <p className="error-text form-hint" data-testid="quantity-input-error">{errors.quantity}
            </p>}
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