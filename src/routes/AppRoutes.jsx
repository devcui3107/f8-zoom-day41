import { HashRouter, Route, Routes } from 'react-router-dom'
// Layouts
import RootLayout from '@/layouts/RootLayout'

// Pages
import FixScrollToTop from '@/components/FixScrollToTop'
import HomePage from '@/pages/Home'
import ProductDetail from '@/pages/ProductDetail'
import ProductList from '@/pages/ProductList'

function AppRoutes() {
  return (
    <HashRouter>
      <FixScrollToTop />
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<HomePage />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductDetail />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default AppRoutes
