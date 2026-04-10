import { Outlet } from 'react-router'
import './index.css'
import Header from './components/Header'

export default function App() {
  return (
    <div className="min-h-screen w-full flex flex-col bg-white">
      <Header />
      <main className="flex w-full flex-col flex-1 items-center">
        <Outlet />
      </main>
    </div>
  )
}

