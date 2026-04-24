import {useState} from 'react'
import './App.css'
import Context from './components/Context'
import Card from './components/card/Card.jsx'


function App() {
  const [count,setCount] = useState(0);

  return (
    <>
     <Context.Provider value={{count,setCount}}>
      
      <h1>{count}</h1>
    <div className="app-container">
      <Card name="Balamurugan" email="bala@example.com" btnName="btn1" />
      <Card name="Arun Kumar" email="arun@example.com" btnName="btn2" />
      <Card name="Priya Sharma" email="priya@example.com" btnName="btn3" />
    </div>
    
     </Context.Provider>
     </> 
  )
}

export default App



