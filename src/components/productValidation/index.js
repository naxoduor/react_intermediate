import React, {useState} from "react";
import "./index.css";

function ProductValidation () {
const [product, setProduct]=useState({
  name:"",
  quantity:""
})

const [errors, setErrors]=useState({})
const [errorPresent, setErrorPresent] = useState(false)


const handleInputChange = (field, value) => {
  const updatedProduct = {...product, [field]: value}
  setProduct(updatedProduct)
  
  // Validate on input change
  const newErrors = {}
  if(field === 'name' && !value.trim()){
    newErrors.name="Product name is required"
  }
  if(field === 'quantity' && !value){
    newErrors.quantity="Quantity is required"
  }
  
  setErrors(newErrors)
  setErrorPresent(Object.keys(newErrors).length > 0)
}

const handleSubmit = (e) =>{
  e.preventDefault()
  console.log("Product submitted successfully") 
}

  return (
    <div className="layout-column justify-contents-center align-items-center">
      <section className="card pa-50">
        <form className="layout-column" noValidate onSubmit={handleSubmit}>
          <label>
            <input
              type="text"
              onInput={(e) => handleInputChange('name', e.target.value)}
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
              onInput={(e) => handleInputChange('quantity', e.target.value)}
              onBlur={null}
              className={`white large outlined`}
              placeholder="Quantity"
            />
            {errors.quantity && <p className="error-text form-hint" data-testid="quantity-input-error">{errors.quantity}
            </p>}
          </label>
          <button className="mt-50" type="submit" data-testid="submit-button" disabled={errorPresent || !product.name.trim() || !product.quantity}>
            Submit
          </button>
        </form>
      </section>
    </div>
  );
}

export default ProductValidation;