import React, { useState } from 'react'
import type { Todo } from '../types/todo'
import { Header } from '../components/layout/Header'
import { TodoForm } from '../components/todo/TodoForm'
import { TodoItem } from '../components/todo/TodoItem'
import { TodoSummary } from '../components/todo/TodoSummary'

export const TodoPage: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, title: 'Estudar React', completed: false },
    { id: 2, title: 'Praticar TypeScript', completed: true },
  ])

  const handleAddTodo = (title: string): void => {
    setTodos(prevTodos => {
      const nextId = prevTodos.length > 0 ? prevTodos[prevTodos.length - 1].id + 1 : 1

      const newTodo: Todo = {
        id: nextId,
        title,
        completed: false,
      }

      return [...prevTodos, newTodo]
    })
  }

  const handleToggleTodo = (id: number): void => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  const handleRemoveTodo = (id: number): void => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id))
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
      <div className="mx-auto max-w-md px-4 py-10">
        <Header />
        <TodoForm onAdd={handleAddTodo} />

        {todos.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Nenhuma tarefa por aqui. Que tal criar a primeira?
          </p>
        ) : (
          <ul className="space-y-2">
            {todos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={handleToggleTodo}
                onRemove={handleRemoveTodo}
              />
            ))}
          </ul>
        )}

        <TodoSummary todos={todos} />
      </div>
    </div>
  )
}
