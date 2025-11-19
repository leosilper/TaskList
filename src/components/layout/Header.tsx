import React from 'react'
import { useTheme } from '../../context/ThemeContext'

export const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="mb-6 flex items-center justify-between">
      <div>
        <h1 className="text-xl font-bold sm:text-2xl">Lista de Tarefas</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Exemplo com React, TypeScript, Context e Tailwind
        </p>
      </div>

      <button
        type="button"
        onClick={toggleTheme}
        className="rounded-full border border-slate-300 px-3 py-1 text-sm hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-800 transition-colors"
      >
        {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
      </button>
    </header>
  )
}
