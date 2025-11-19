import React from 'react'
import type { Todo } from '../../types/todo'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: number) => void
  onRemove: (id: number) => void
}

export const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onRemove }) => {
  const handleChange = (): void => {
    onToggle(todo.id)
  }

  const handleRemove = (): void => {
    onRemove(todo.id)
  }

  return (
    <li className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800">
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={handleChange}
          className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
        />
        <span className={todo.completed ? 'line-through text-slate-400' : ''}>
          {todo.title}
        </span>
      </label>

      <button
        type="button"
        onClick={handleRemove}
        className="text-xs text-red-500 hover:text-red-600"
      >
        Remover
      </button>
    </li>
  )
}
