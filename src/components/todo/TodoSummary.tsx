import React from 'react'
import type { Todo } from '../../types/todo'

interface TodoSummaryProps {
  todos: Todo[]
}

export const TodoSummary: React.FC<TodoSummaryProps> = ({ todos }) => {
  const total = todos.length
  const completed = todos.filter(todo => todo.completed).length

  return (
    <div className="mt-4 flex justify-between text-xs text-slate-500 dark:text-slate-400">
      <span>Total: {total}</span>
      <span>Concluídas: {completed}</span>
    </div>
  )
}
