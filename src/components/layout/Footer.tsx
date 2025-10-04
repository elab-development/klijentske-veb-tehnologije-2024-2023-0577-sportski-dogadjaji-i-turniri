import { Github, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className='bg-indigo-700 text-indigo-100 mt-10'>
      <div className='mx-auto max-w-6xl px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4'>
        <p className='text-sm'>
          &copy; {new Date().getFullYear()} sports.org — All rights reserved.
        </p>

        <div className='flex items-center gap-4'>
          <a
            href='mailto:info@sports.org'
            className='flex items-center gap-1 hover:text-white transition'
          >
            <Mail className='h-4 w-4' /> Email
          </a>
          <a
            href='https://github.com/'
            target='_blank'
            rel='noopener noreferrer'
            className='flex items-center gap-1 hover:text-white transition'
          >
            <Github className='h-4 w-4' /> GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}