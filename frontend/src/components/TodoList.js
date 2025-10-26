import React, { useState } from 'react';
import './TodoList.css';

function TodoList({ todos, onToggle, onUpdate, onDelete }) {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.title);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText('');
  };

  const saveEdit = (id) => {
    if (editText.trim()) {
      onUpdate(id, editText);
      setEditingId(null);
      setEditText('');
    }
  };

  const handleKeyPress = (e, id) => {
    if (e.key === 'Enter') {
      saveEdit(id);
    } else if (e.key === 'Escape') {
      cancelEdit();
    }
  };

  if (todos.length === 0) {
    return (
      <div className="card border-0 shadow-sm">
        <div className="card-body text-center py-5">
          <i className="bi bi-inbox display-1 text-muted mb-3"></i>
          <h5 className="text-muted mb-2">TODOがありません</h5>
          <p className="text-muted small">上の入力欄から新しいTODOを追加してください</p>
        </div>
      </div>
    );
  }

  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <div key={todo.id} className="card border-0 shadow-sm mb-3">
          <div className="card-body">
            <div className="d-flex align-items-center">
              {/* チェックボックス */}
              <div className="form-check me-3">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => onToggle(todo)}
                  className="form-check-input"
                  id={`todo-${todo.id}`}
                />
              </div>

              {editingId === todo.id ? (
                /* 編集モード */
                <div className="flex-grow-1">
                  <div className="input-group mb-2">
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onKeyDown={(e) => handleKeyPress(e, todo.id)}
                      className="form-control"
                      autoFocus
                    />
                  </div>
                  <div className="btn-group btn-group-sm" role="group">
                    <button
                      onClick={() => saveEdit(todo.id)}
                      className="btn btn-success"
                    >
                      <i className="bi bi-check-lg me-1"></i>
                      保存
                    </button>
                    <button
                      onClick={cancelEdit}
                      className="btn btn-secondary"
                    >
                      <i className="bi bi-x-lg me-1"></i>
                      キャンセル
                    </button>
                  </div>
                </div>
              ) : (
                /* 表示モード */
                <>
                  <label
                    htmlFor={`todo-${todo.id}`}
                    className={`flex-grow-1 mb-0 ${todo.completed ? 'text-decoration-line-through text-muted' : ''}`}
                    style={{ cursor: 'pointer' }}
                  >
                    {todo.title}
                  </label>
                  <div className="btn-group btn-group-sm ms-2" role="group">
                    <button
                      onClick={() => startEdit(todo)}
                      className="btn btn-outline-primary"
                      title="編集"
                    >
                      <i className="bi bi-pencil"></i>
                    </button>
                    <button
                      onClick={() => onDelete(todo.id)}
                      className="btn btn-outline-danger"
                      title="削除"
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TodoList;
