import Loading from '@/components/Loading'
import ProductCard from '@/components/ProductCard'
import {
  actions as productActions,
  selectors as productSelectors,
} from '@/store/products'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

function ProductList() {
  const dispatch = useDispatch()
  const products = useSelector(productSelectors.getList)

  useEffect(() => {
    dispatch(productActions.getList())
  }, [dispatch])

  return products.length === 0 ? (
    <div className="min-h-screen flex items-center justify-center">
      <Loading />
    </div>
  ) : (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-3 gap-y-5">
      {products.map(prod => (
        <ProductCard key={prod.id} product={prod} />
      ))}
    </div>
  )
}

export default ProductList
