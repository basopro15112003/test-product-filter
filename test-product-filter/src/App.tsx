import './App.css'
import { ProductList } from './components/productList'
import { mockProducts } from './data/ProductData'

function App() {

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 py-8">
      <ProductList products={mockProducts} />
    </div>
    </>
  )
}

export default App
