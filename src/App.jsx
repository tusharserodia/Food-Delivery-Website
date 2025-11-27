import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './Pages/Home'
import { ToastContainer} from 'react-toastify';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <div className='text-3xl font-bold underline text-red-700'>Helllo World</div> */}
      <Home/>
      <ToastContainer/>
    </>
  )
}

export default App
