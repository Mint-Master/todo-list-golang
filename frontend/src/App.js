import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import TodoList from './components/TodoList';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch todos from backend
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/todos`);
      setTodos(response.data);
      setError('');
    } catch (err) {
      setError('TODOの取得に失敗しました');
      console.error('Error fetching todos:', err);
    } finally {
      setLoading(false);
    }
  };

  // Add new todo
  const addTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;

    try {
      const response = await axios.post(`${API_URL}/api/todos`, {
        title: newTodo
      });
      setTodos([...todos, response.data]);
      setNewTodo('');
      setError('');
    } catch (err) {
      setError('TODOの追加に失敗しました');
      console.error('Error adding todo:', err);
    }
  };

  // Toggle todo completion
  const toggleTodo = async (todo) => {
    try {
      const response = await axios.put(`${API_URL}/api/todos/${todo.id}`, {
        title: todo.title,
        completed: !todo.completed
      });
      setTodos(todos.map(t => t.id === todo.id ? response.data : t));
      setError('');
    } catch (err) {
      setError('TODOの更新に失敗しました');
      console.error('Error toggling todo:', err);
    }
  };

  // Update todo title
  const updateTodo = async (id, newTitle) => {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;

    try {
      const response = await axios.put(`${API_URL}/api/todos/${id}`, {
        title: newTitle,
        completed: todo.completed
      });
      setTodos(todos.map(t => t.id === id ? response.data : t));
      setError('');
    } catch (err) {
      setError('TODOの更新に失敗しました');
      console.error('Error updating todo:', err);
    }
  };

  // Delete todo
  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API_URL}/api/todos/${id}`);
      setTodos(todos.filter(t => t.id !== id));
      setError('');
    } catch (err) {
      setError('TODOの削除に失敗しました');
      console.error('Error deleting todo:', err);
    }
  };

  return (
    <div className="App">
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-8">
            {/* ヘッダー */}
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body text-center py-4">
                <h1 className="display-5 fw-bold text-primary mb-0">
                  <i className="bi bi-check2-square me-2"></i>
                  TODOリスト
                </h1>
              </div>
            </div>

            {/* エラーメッセージ */}
            {error && (
              <div className="alert alert-danger alert-dismissible fade show" role="alert">
                <i className="bi bi-exclamation-triangle-fill me-2"></i>
                {error}
                <button type="button" className="btn-close" onClick={() => setError('')}></button>
              </div>
            )}

            {/* 入力フォーム */}
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body">
                <form onSubmit={addTodo}>
                  <div className="input-group input-group-lg">
                    <input
                      type="text"
                      value={newTodo}
                      onChange={(e) => setNewTodo(e.target.value)}
                      placeholder="新しいTODOを入力..."
                      className="form-control border-0"
                    />
                    <button type="submit" className="btn btn-primary px-4">
                      <i className="bi bi-plus-lg me-1"></i>
                      追加
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* TODOリスト */}
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">読み込み中...</span>
                </div>
                <p className="mt-3 text-muted">読み込み中...</p>
              </div>
            ) : (
              <TodoList
                todos={todos}
                onToggle={toggleTodo}
                onUpdate={updateTodo}
                onDelete={deleteTodo}
              />
            )}

            {/* 統計情報 */}
            <div className="card border-0 shadow-sm mt-4">
              <div className="card-body">
                <div className="row text-center g-0">
                  <div className="col-4">
                    <div className="py-3">
                      <h3 className="h4 fw-bold text-primary mb-1">{todos.length}</h3>
                      <p className="text-muted small mb-0">全体</p>
                    </div>
                  </div>
                  <div className="col-4 border-start border-end">
                    <div className="py-3">
                      <h3 className="h4 fw-bold text-success mb-1">
                        {todos.filter(t => t.completed).length}
                      </h3>
                      <p className="text-muted small mb-0">完了</p>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="py-3">
                      <h3 className="h4 fw-bold text-warning mb-1">
                        {todos.filter(t => !t.completed).length}
                      </h3>
                      <p className="text-muted small mb-0">未完了</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
