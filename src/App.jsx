import { useState } from 'react'
import './App.css'
import Header from './project/Header'
import Footer from './project/Footer'
import Content from './project/Content'

function App() {
  const [currentLab, setCurrentLab] = useState(1)
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <Header onLabSelect={setCurrentLab} currentLab={currentLab}/>
      <div className="content-area">
        <Content currentLab={currentLab} count={count} setCount={setCount}/>
      </div> 
      <Footer/>
    </div>
  )
}

export default App