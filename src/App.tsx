import { Route, Routes } from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PrintPage } from './pages/PrintPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/print" element={<PrintPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
