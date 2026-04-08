import { Routes, Route } from "react-router-dom"
import HomePage from "./pages/HomePages"

function App() {
  return (
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
  )
}

export default App