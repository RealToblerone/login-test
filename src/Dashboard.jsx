import { useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { getUserData, saveUserData, getDefaultUserData } from './firestore';

export function Dashboard() {
  const { user, logout } = useAuth();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);
  const [editMode, setEditMode] = useState(false);

  // Local state for form fields
  const [notes, setNotes] = useState('');
  const [theme, setTheme] = useState('light');
  const [favoriteColor, setFavoriteColor] = useState('#3b82f6');
  const [customMessage, setCustomMessage] = useState('');
  const [todoList, setTodoList] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [counter, setCounter] = useState(0);

  // Load user data on mount
  useEffect(() => {
    async function loadData() {
      if (user) {
        const data = await getUserData(user.uid);
        if (data) {
          setUserData(data);
          setNotes(data.notes || '');
          setTheme(data.theme || 'light');
          setFavoriteColor(data.favoriteColor || '#3b82f6');
          setCustomMessage(data.customMessage || 'Welcome to your dashboard!');
          setTodoList(data.todoList || []);
          setCounter(data.counter || 0);
        } else {
          // First time user - initialize with defaults
          const defaults = getDefaultUserData();
          setNotes(defaults.notes);
          setTheme(defaults.theme);
          setFavoriteColor(defaults.favoriteColor);
          setCustomMessage(defaults.customMessage);
          setTodoList(defaults.todoList);
          setCounter(defaults.counter);
        }
      }
      setLoading(false);
    }
    loadData();
  }, [user]);

  // Apply theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Save data to Firestore
  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    try {
      await saveUserData(user.uid, {
        notes,
        theme,
        favoriteColor,
        customMessage,
        todoList,
        counter
      });
      setLastSaved(new Date());
    } catch (err) {
      console.error('Save failed:', err);
      alert('Failed to save: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  // Auto-save on changes (debounced)
  useEffect(() => {
    if (!user || loading) return;
    const timer = setTimeout(() => {
      handleSave();
    }, 2000);
    return () => clearTimeout(timer);
  }, [notes, theme, favoriteColor, customMessage, todoList, counter, user, loading]);

  const addTodo = () => {
    if (newTodo.trim()) {
      setTodoList([...todoList, { id: Date.now(), text: newTodo.trim(), done: false }]);
      setNewTodo('');
    }
  };

  const toggleTodo = (id) => {
    setTodoList(todoList.map(todo =>
      todo.id === id ? { ...todo, done: !todo.done } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodoList(todoList.filter(todo => todo.id !== id));
  };

  if (loading) {
    return <div className="dashboard loading">Loading your data...</div>;
  }

  return (
    <div className="dashboard" style={{ '--accent-color': favoriteColor }}>
      <header className="dashboard-header">
        <div className="user-info">
          <h1>{customMessage}</h1>
          <p>Logged in as: {user.displayName || user.email}</p>
        </div>
        <div className="header-actions">
          <button onClick={logout} className="btn btn-secondary">Logout</button>
        </div>
      </header>

      <div className="save-status">
        {saving && <span className="saving">Saving...</span>}
        {lastSaved && !saving && (
          <span className="saved">Last saved: {lastSaved.toLocaleTimeString()}</span>
        )}
        {!lastSaved && !saving && <span className="not-saved">Not saved yet</span>}
        <button onClick={handleSave} disabled={saving} className="btn btn-primary">
          Save Now
        </button>
      </div>

      <div className="dashboard-grid">
        {/* Notes Section */}
        <section className="card">
          <h3>📝 Notes</h3>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Write your notes here... (auto-saves)"
            rows={6}
            className="notes-textarea"
          />
          <small>Character count: {notes.length}</small>
        </section>

        {/* Theme & Color Section */}
        <section className="card">
          <h3>🎨 Appearance</h3>
          <div className="form-group">
            <label>Theme</label>
            <select value={theme} onChange={(e) => setTheme(e.target.value)} className="theme-select">
              <option value="light">☀️ Light</option>
              <option value="dark">🌙 Dark</option>
            </select>
          </div>
          <div className="form-group">
            <label>Accent Color</label>
            <input
              type="color"
              value={favoriteColor}
              onChange={(e) => setFavoriteColor(e.target.value)}
              className="color-picker"
            />
            <span>Current: {favoriteColor}</span>
          </div>
        </section>

        {/* Custom Message Section */}
        <section className="card">
          <h3>💬 Custom Welcome Message</h3>
          <input
            type="text"
            value={customMessage}
            onChange={(e) => setCustomMessage(e.target.value)}
            placeholder="Enter your custom message"
            className="message-input"
          />
        </section>

        {/* Counter Section */}
        <section className="card counter-card">
          <h3>🔢 Counter</h3>
          <div className="counter-display">{counter}</div>
          <div className="counter-controls">
            <button onClick={() => setCounter(c => c - 1)} className="btn">−</button>
            <button onClick={() => setCounter(c => c + 1)} className="btn">+</button>
            <button onClick={() => setCounter(0)} className="btn btn-secondary">Reset</button>
          </div>
        </section>

        {/* Todo List Section */}
        <section className="card todo-card">
          <h3>✅ Todo List</h3>
          <div className="todo-input">
            <input
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addTodo()}
              placeholder="Add a new task..."
              className="todo-input-field"
            />
            <button onClick={addTodo} className="btn btn-primary">Add</button>
          </div>
          <ul className="todo-list">
            {todoList.length === 0 && <li className="empty-todo">No tasks yet. Add one above!</li>}
            {todoList.map(todo => (
              <li key={todo.id} className={todo.done ? 'done' : ''}>
                <label>
                  <input
                    type="checkbox"
                    checked={todo.done}
                    onChange={() => toggleTodo(todo.id)}
                  />
                  <span>{todo.text}</span>
                </label>
                <button onClick={() => deleteTodo(todo.id)} className="btn btn-danger btn-sm">Delete</button>
              </li>
            ))}
          </ul>
          <small>{todoList.filter(t => t.done).length} / {todoList.length} completed</small>
        </section>

        {/* Device Info Section */}
        <section className="card device-info">
          <h3>📱 Device Info (for cross-device testing)</h3>
          <div className="device-details">
            <p><strong>User Agent:</strong> {navigator.userAgent}</p>
            <p><strong>Platform:</strong> {navigator.platform}</p>
            <p><strong>Screen:</strong> {screen.width}×{screen.height}</p>
            <p><strong>Timezone:</strong> {Intl.DateTimeFormat().resolvedOptions().timeZone}</p>
            <p><strong>Language:</strong> {navigator.language}</p>
            <p><strong>Online:</strong> {navigator.onLine ? 'Yes' : 'No'}</p>
            <p><strong>Firebase UID:</strong> {user?.uid}</p>
          </div>
        </section>
      </div>

      <footer className="dashboard-footer">
        <p>🔄 <strong>Cross-device test:</strong> Log in on another device/browser with the same account.
        Your notes, theme, color, counter, and todos should sync automatically!</p>
        <p>💡 All changes auto-save to Firestore every 2 seconds. Click "Save Now" for immediate sync.</p>
      </footer>
    </div>
  );
}