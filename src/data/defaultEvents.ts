import { type Event } from '../types/event';

export const defaultEvents: Event[] = [
  {
    id: '1',
    title: 'Belgrade Basketball Cup',
    description: 'Streetball tournament in Dorćol.',
    sport: 'Basketball',
    date: '2025-09-05',
    time: '18:00',
    location: {
      city: 'Belgrade',
      country: 'Serbia',
      lat: 44.8176,
      lng: 20.4569,
    },
    teams: [
      {
        name: 'Dorćol Ballers',
        players: ['Milan', 'Nikola', 'Marko', 'Jovan', 'Stefan'],
      },
      {
        name: 'Kalemegdan Kings',
        players: ['Petar', 'Luka', 'Nemanja', 'Vuk', 'Aleksa'],
      },
    ],
  },
  {
    id: '2',
    title: 'Sunday Football League',
    description: 'Weekly amateur football league.',
    sport: 'Football',
    date: '2025-09-07',
    time: '16:00',
    location: {
      city: 'Novi Sad',
      country: 'Serbia',
      lat: 45.2671,
      lng: 19.8335,
    },
    teams: [
      {
        name: 'NS United',
        players: [
          'Ivan',
          'Stefan',
          'Milos',
          'Bogdan',
          'Dusan',
          'Vladimir',
          'Ognjen',
          'Andrija',
          'Nikola',
          'Aleksandar',
          'Uros',
        ],
      },
      {
        name: 'Petrovaradin FC',
        players: [
          'Lazar',
          'Darko',
          'Janko',
          'Mihajlo',
          'Filip',
          'Veljko',
          'Radovan',
          'Vlada',
          'Dejan',
          'Nenad',
          'Dragan',
        ],
      },
    ],
  },
  {
    id: '3',
    title: 'Tennis Open',
    description: 'Open singles tournament.',
    sport: 'Tennis',
    date: '2025-09-10',
    time: '14:00',
    location: {
      city: 'Niš',
      country: 'Serbia',
      lat: 43.3209,
      lng: 21.8958,
    },
    teams: [
      { name: 'Player A', players: ['Novak'] },
      { name: 'Player B', players: ['Filip'] },
    ],
  },
  {
    id: '4',
    title: 'Volleyball Clash',
    description: 'Friendly beach volleyball match.',
    sport: 'Volleyball',
    date: '2025-09-12',
    time: '17:30',
    location: {
      city: 'Belgrade',
      country: 'Serbia',
      lat: 44.7886,
      lng: 20.4173,
    },
    teams: [
      { name: 'Sand Masters', players: ['Ana', 'Jelena', 'Milica', 'Ivana'] },
      {
        name: 'Beach Strikers',
        players: ['Teodora', 'Mina', 'Sara', 'Katarina'],
      },
    ],
  },
  {
    id: '5',
    title: 'Running Challenge',
    description: '10k marathon event.',
    sport: 'Running',
    date: '2025-09-15',
    time: '09:00',
    location: {
      city: 'Belgrade',
      country: 'Serbia',
      lat: 44.8231,
      lng: 20.4506,
    },
    teams: [
      { name: 'Fast Feet', players: ['Nikola', 'Milos', 'Stefan'] },
      { name: 'Road Runners', players: ['Jovan', 'Vladimir', 'Ivan'] },
    ],
  },
  // … Continue the same pattern for all events (6–20)
  {
    id: '20',
    title: 'Rugby Clash',
    description: 'Rugby sevens friendly.',
    sport: 'Rugby',
    date: '2025-10-06',
    time: '15:00',
    location: {
      city: 'Belgrade',
      country: 'Serbia',
      lat: 44.8156,
      lng: 20.4569,
    },
    teams: [
      {
        name: 'Belgrade Bulls',
        players: [
          'Nikola',
          'Luka',
          'Milan',
          'Stefan',
          'Marko',
          'Vladimir',
          'Filip',
        ],
      },
      {
        name: 'Novi Sad Rhinos',
        players: [
          'Petar',
          'Dusan',
          'Nemanja',
          'Jovan',
          'Aleksandar',
          'Bogdan',
          'Andrija',
        ],
      },
    ],
  },
];