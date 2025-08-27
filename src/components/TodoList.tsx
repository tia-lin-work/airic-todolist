'use client';

import React, { useState, useTransition } from 'react';
import { Todo, validateTodo } from '@/lib/schemas';

// Icon components using SVG
const PlusIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
);

const CheckIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const TrashIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

const EditIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
  </svg>
);

const XIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodoText, setNewTodoText] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const [isPending, startTransition] = useTransition();

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    
    const validation = validateTodo(newTodoText);
    if (!validation.success) {
      alert(validation.error);
      return;
    }

    startTransition(() => {
      const newTodo: Todo = {
        id: Date.now().toString(),
        text: newTodoText.trim(),
        completed: false,
        createdAt: new Date(),
      };
      setTodos(prev => [...prev, newTodo]);
      setNewTodoText('');
    });
  };

  const toggleComplete = (id: string) => {
    startTransition(() => {
      setTodos(prev =>
        prev.map(todo =>
          todo.id === id ? { ...todo, completed: !todo.completed } : todo
        )
      );
    });
  };

  const deleteTodo = (id: string) => {
    startTransition(() => {
      setTodos(prev => prev.filter(todo => todo.id !== id));
    });
  };

  const startEdit = (id: string, currentText: string) => {
    setEditingId(id);
    setEditText(currentText);
  };

  const saveEdit = () => {
    if (!editingId) return;
    
    const validation = validateTodo(editText);
    if (!validation.success) {
      alert(validation.error);
      return;
    }

    startTransition(() => {
      setTodos(prev =>
        prev.map(todo =>
          todo.id === editingId ? { ...todo, text: editText.trim() } : todo
        )
      );
      setEditingId(null);
      setEditText('');
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText('');
  };

  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border-4 border-yellow-400">
      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 px-6 py-8 text-center">
        <h1 className="text-3xl font-bold text-white mb-2">📝 我的待辦清單</h1>
        <p className="text-yellow-100">
          已完成 {completedCount} / {totalCount} 項任務
        </p>
      </div>

      {/* Add new todo form */}
      <div className="p-6 bg-yellow-50 border-b-2 border-yellow-200">
        <form onSubmit={addTodo} className="flex gap-3">
          <input
            type="text"
            value={newTodoText}
            onChange={(e) => setNewTodoText(e.target.value)}
            placeholder="輸入新的待辦事項..."
            className="flex-1 px-4 py-3 border-2 border-yellow-300 rounded-lg focus:border-yellow-500 focus:outline-none bg-white text-gray-800 placeholder-gray-500"
            disabled={isPending}
          />
          <button
            type="submit"
            disabled={isPending || !newTodoText.trim()}
            className="bg-yellow-500 hover:bg-yellow-600 disabled:bg-yellow-300 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-all duration-200 disabled:cursor-not-allowed"
          >
            <PlusIcon />
            添加
          </button>
        </form>
      </div>

      {/* Todo list */}
      <div className="max-h-96 overflow-y-auto bg-white">
        {todos.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            <div className="text-6xl mb-4">📋</div>
            <p className="text-lg">還沒有待辦事項</p>
            <p className="text-sm">在上方添加你的第一個任務吧！</p>
          </div>
        ) : (
          <div className="divide-y-2 divide-yellow-100">
            {todos.map((todo) => (
              <div
                key={todo.id}
                className={`p-4 flex items-center gap-4 hover:bg-yellow-50 transition-colors duration-150 ${
                  todo.completed ? 'bg-yellow-25' : ''
                }`}
              >
                {/* Complete toggle */}
                <button
                  onClick={() => toggleComplete(todo.id)}
                  disabled={isPending}
                  className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                    todo.completed
                      ? 'bg-yellow-500 border-yellow-500 text-white'
                      : 'border-yellow-400 hover:border-yellow-500'
                  }`}
                >
                  {todo.completed && <CheckIcon />}
                </button>

                {/* Todo text */}
                <div className="flex-1">
                  {editingId === todo.id ? (
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="w-full px-2 py-1 border-2 border-yellow-300 rounded focus:border-yellow-500 focus:outline-none bg-white"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          saveEdit();
                        } else if (e.key === 'Escape') {
                          cancelEdit();
                        }
                      }}
                      autoFocus
                    />
                  ) : (
                    <span
                      className={`text-gray-800 ${
                        todo.completed
                          ? 'line-through text-gray-500'
                          : ''
                      }`}
                    >
                      {todo.text}
                    </span>
                  )}
                </div>

                {/* Action buttons */}
                <div className="flex gap-2">
                  {editingId === todo.id ? (
                    <>
                      <button
                        onClick={saveEdit}
                        disabled={isPending}
                        className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors duration-150"
                        title="保存"
                      >
                        <CheckIcon />
                      </button>
                      <button
                        onClick={cancelEdit}
                        disabled={isPending}
                        className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors duration-150"
                        title="取消"
                      >
                        <XIcon />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => startEdit(todo.id, todo.text)}
                        disabled={isPending || todo.completed}
                        className="p-2 text-yellow-600 hover:bg-yellow-100 rounded-lg transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
                        title="編輯"
                      >
                        <EditIcon />
                      </button>
                      <button
                        onClick={() => deleteTodo(todo.id)}
                        disabled={isPending}
                        className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors duration-150"
                        title="刪除"
                      >
                        <TrashIcon />
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer stats */}
      {todos.length > 0 && (
        <div className="px-6 py-4 bg-yellow-50 border-t-2 border-yellow-200 text-center">
          <div className="flex justify-center gap-8 text-sm text-gray-600">
            <span>總計: {totalCount}</span>
            <span>已完成: {completedCount}</span>
            <span>剩餘: {totalCount - completedCount}</span>
          </div>
        </div>
      )}
    </div>
  );
}