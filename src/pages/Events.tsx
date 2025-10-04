import EventCard from '../components/events/EventCard';
import { useEvents } from '../context/EventsContext';

export default function Events() {
  const { events } = useEvents();

  return (
    <section className='mx-auto max-w-6xl space-y-6'>
      <div>
        <h1 className='text-2xl font-semibold'>All Events</h1>
        <p className='text-gray-600'>Browse every event in the app.</p>
      </div>

      {events.length ? (
        <ul className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
          {events.map((e) => (
            <li key={e.id}>
              <EventCard event={e} />
            </li>
          ))}
        </ul>
      ) : (
        <div className='rounded-2xl border bg-white p-8 text-center text-gray-600'>
          No events yet.{' '}
          <a
            href='/new'
            className='text-indigo-700 underline hover:no-underline'
          >
            Create one
          </a>
          .
        </div>
      )}
    </section>
  );
}