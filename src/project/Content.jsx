import React from 'react'
import './content.css'

import reactLogo from '../assets/react.svg'
import viteLogo from '/vite.svg'

import Container from './Container'
import Button from './Button'

const Content = ({ currentLab, count, setCount, onLabSelect }) => {
  const handleButtonClick = () => {
    setCount(count + 5)
  }

  switch(currentLab) {
    case 1:
      return (
        <div>
          <div>
            <a href="https://vite.dev" target="_blank">
              <img src={viteLogo} className="logo" alt="Vite logo" />
            </a>
            <a href="https://react.dev" target="_blank">
              <img src={reactLogo} className="logo react" alt="React logo" />
            </a>
          </div>
          <Container>
            <h1>Hello World App</h1>
            <div className="card">
              <button onClick={() => setCount((count) => count + 1)}>
                count is {count}
              </button>
              <div style={{ marginTop: '20px' }}>
                <Button onClick={handleButtonClick} variant="primary">
                  Кнопка плюс пять
                </Button>
              </div>
            </div>
            <p className="read-the-docs">
              Click on the Vite and React logos to learn more
            </p>
          </Container>
        </div>
      )
    case 2:
      return (
        <Container>
          <h2>Лаб 3: Page Layout</h2>
          <p>
            В этой лабораторной работе демонстрируется макет страницы с компонентами Header, Footer, Menu и Content
          </p>
        
          <div style={{ 
            height: '150px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            backgroundColor: '#375a7dff',
            borderRadius: '10px',
            border: '2px solid #000000ff',
            margin: '2rem 0'
          }}>
            <div style={{ textAlign: 'center' }}>
              <h3>Реализованные компоненты</h3>
              <p>Header  Content  Footer</p>
            </div>
          </div>
        
          <p style={{ marginTop: '2rem', fontStyle: 'italic' }}>
            Используй навигацию выше для переключения между лабораторными
          </p>
        </Container>
      )
    default:
      return <div>Select a lab</div>
  }
}

export default Content