import './App.css';
import Header from './Header'
import { Outlet } from 'react-router'

export default function App() {
  return (
    <>
      <Header />
      <Outlet />
    </>
  )
}
