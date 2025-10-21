 import Home from './components/home'
 import  './components/home.css'
import './App.css'
import ColorBox from './ColorBox'

function App() {
  

  return (
    <>
    <Home name="Vishal"age="20" course="Bca"/> 
    <Home name="Ankit" age="21" course="ba"/>
    <Home name="Rohit" age="32" course="mba"/>
    <ColorBox/>
    <ColorBox/> 
    
   </>
  )
}

export default App
