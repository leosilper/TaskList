import React from 'react'
import { ThemeProvider } from './context/ThemeContext'
import { TodoPage } from './pages/TodoPage'

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <TodoPage />
    </ThemeProvider>
  )
}

export default App
