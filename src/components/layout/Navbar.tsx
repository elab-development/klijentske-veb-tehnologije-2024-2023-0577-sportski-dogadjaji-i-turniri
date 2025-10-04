import { NavLink } from 'react-router-dom';
import { Trophy, Home, PlusCircle, Phone, CalendarDays } from 'lucide-react';

export default function Navbar() {
  return (
    <header className='bg-indigo-600 text-white shadow'>
      <div className='mx-auto flex max-w-6xl items-center justify-between px-4 py-3'>
        <NavLink to='/' className='flex items-center gap-2 text-lg font-bold'>
          <Trophy className='h-6 w-6' />
          sports.org
        </NavLink>

        <nav className='flex items-center gap-4'>
          <NavLink
            to='/'
            end
            className={({ isActive }) =>
              `flex items-center gap-1 px-3 py-2 rounded-md transition ${
                isActive ? 'bg-indigo-800' : 'hover:bg-indigo-700'
              }`
            }
          >
            <Home className='h-4 w-4' /> Home
          </NavLink>

          <NavLink
            to='/events'
            className={({ isActive }) =>
              `flex items-center gap-1 px-3 py-2 rounded-md transition ${
                isActive ? 'bg-indigo-800' : 'hover:bg-indigo-700'
              }`
            }
          >
            <CalendarDays className='h-4 w-4' /> Events
          </NavLink>

          <NavLink
            to='/new'
            className={({ isActive }) =>
              `flex items-center gap-1 px-3 py-2 rounded-md transition ${
                isActive ? 'bg-indigo-800' : 'hover:bg-indigo-700'
              }`
            }
          >
            <PlusCircle className='h-4 w-4' /> Add Event
          </NavLink>

          <NavLink
            to='/contact'
            className={({ isActive }) =>
              `flex items-center gap-1 px-3 py-2 rounded-md transition ${
                isActive ? 'bg-indigo-800' : 'hover:bg-indigo-700'
              }`
            }
          >
            <Phone className='h-4 w-4' /> Contact
          </NavLink>
        </nav>
      </div>
    </header>
  );
}