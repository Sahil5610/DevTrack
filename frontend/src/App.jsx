import { BrowserRouter, Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Dashboard from './pages/Dashboard'
import Issues from './pages/Issues'
import KanbanBoard from './pages/KanbanBoard'

export default function App() {
  return <BrowserRouter>
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="issues" element={<Issues />} />
        <Route path="board" element={<KanbanBoard />} />
      </Route>
    </Routes>
  </BrowserRouter>
}
