import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Product from './OptimizeASearch/Product.jsx'
import Parent3 from './PreventFunctionReRender/Parent3.jsx'
import Parent from './PreventChildReRender/Parent.jsx'
import ExpensiveCalculation from './ExpensiceCalculation/ExpensiveCalculation.jsx'
import ProductList from './ProductListOptimization/ProductList.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Product/>
    <Parent/>
    <Parent3/>
    <ExpensiveCalculation/>
    <ProductList/>
  </StrictMode>,
)
