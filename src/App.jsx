import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Layout from './components/Layout'
import Home from './pages/Home'
import Companion from './pages/Companion'
import Wellness from './pages/Wellness'
import Journal from './pages/Journal'
import Resources from './pages/Resources'

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/companion" element={<Companion />} />
            <Route path="/wellness" element={<Wellness />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/resources" element={<Resources />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}
