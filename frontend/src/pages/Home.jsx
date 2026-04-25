import { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import taskService from '../services/task.service';

const Home = () => {
  const authContext = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [tasks, setTasks] = useState([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (authContext?.token) {
      fetchTasks();
    } else {
      setFetching(false);
    }
  }, [authContext?.token]);

  const fetchTasks = async () => {
    try {
      setFetching(true);
      const data = await taskService.getTasks();
      setTasks(data);
    } catch (err) {
      console.error('Failed to fetch tasks:', err);
      setError('Could not load tasks. Please try again.');
    } finally {
      setFetching(false);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    try {
      setLoading(true);
      const newTask = await taskService.createTask(newTaskTitle);
      setTasks([newTask, ...tasks]);
      setNewTaskTitle('');
    } catch (err) {
      setError('Failed to create task.');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleTask = async (id, currentStatus) => {
    try {
      const updated = await taskService.updateTask(id, { is_completed: !currentStatus });
      setTasks(tasks.map(t => t.id === id ? updated : t));
    } catch (err) {
      setError('Failed to update task.');
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await taskService.deleteTask(id);
      setTasks(tasks.filter(t => t.id !== id));
    } catch (err) {
      setError('Failed to delete task.');
    }
  };

  if (!authContext) return null;
  const { token, logoutUser } = authContext;

  if (!token) {
    return (
      <div className="flex flex-col items-center justify-center flex-grow px-4 text-center py-20">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
          Manage your workflow <br />
          <span className="text-indigo-600">with TaskMaster</span>
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-xl mx-auto leading-relaxed">
          The simplest way to keep track of your daily tasks and stay productive. 
          Join thousands of users who have streamlined their day.
        </p>
        <div className="flex gap-4">
          <Link to="/register" className="px-8 py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-indigo-600 transition-all shadow-lg">Get Started</Link>
          <Link to="/login" className="px-8 py-3 bg-white text-gray-900 border border-gray-200 rounded-xl font-bold hover:bg-gray-50 transition-all">Sign In</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto w-full px-4 py-12 flex-grow">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">My Workspace</h1>
          <p className="text-gray-500 mt-1">Keep track of your goals and daily progress.</p>
        </div>
        <button 
          onClick={() => { logoutUser(); navigate('/login'); }}
          className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-red-600 font-medium bg-white border border-gray-100 rounded-lg hover:bg-red-50 transition-all"
        >
          Sign out
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/40 border border-gray-100 p-6 mb-10">
        <form onSubmit={handleCreateTask} className="flex gap-3">
          <input 
            type="text" 
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            placeholder="What needs to be done?"
            className="flex-grow px-5 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-indigo-600 outline-none transition-all"
          />
          <button 
            type="submit"
            disabled={loading || !newTaskTitle.trim()}
            className="px-6 py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-indigo-600 transition-all disabled:opacity-50 flex items-center gap-2"
          >
            {loading ? 'Adding...' : 'Add Task'}
          </button>
        </form>
        {error && <p className="mt-4 text-sm text-red-500 font-medium px-2">{error}</p>}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
          <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider">Active Tasks</h3>
          <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md">{tasks.length} Total</span>
        </div>

        {fetching ? (
          <div className="p-12 text-center">
            <div className="animate-spin h-8 w-8 text-indigo-600 mx-auto border-4 border-indigo-600 border-t-transparent rounded-full"></div>
            <p className="mt-4 text-gray-500">Loading your tasks...</p>
          </div>
        ) : tasks.length === 0 ? (
          <div className="p-12 text-center flex flex-col items-center">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg>
            </div>
            <h3 className="text-lg font-bold text-gray-900">No tasks yet</h3>
            <p className="text-gray-500 mt-1 max-w-xs">Start by adding your first task above. What's on your mind today?</p>
          </div>
        ) : (
          <ul className="divide-y divide-gray-100">
            {tasks.map((task) => (
              <li key={task.id} className="group px-6 py-5 flex items-center justify-between hover:bg-gray-50/50 transition-all">
                <div className="flex items-center gap-4 flex-grow cursor-pointer" onClick={() => handleToggleTask(task.id, task.is_completed)}>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                    task.is_completed ? 'bg-green-500 border-green-500' : 'border-gray-300 group-hover:border-indigo-400'
                  }`}>
                    {task.is_completed && <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>}
                  </div>
                  <span className={`text-lg transition-all ${
                    task.is_completed ? 'text-gray-400 line-through' : 'text-gray-800'
                  }`}>
                    {task.title}
                  </span>
                </div>
                <button 
                  onClick={() => handleDeleteTask(task.id)}
                  className="p-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

    </div>
  );
};

export default Home;
