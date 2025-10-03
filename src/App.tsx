import { Outlet } from 'react-router-dom';

function App() {
  return (
    <div className='min-h-screen bg-gray-50 text-gray-900'>
      <main className='mx-auto max-w-6xl px-4 py-8'>
        <Outlet />
      </main>
    </div>
  );
}

export default App;