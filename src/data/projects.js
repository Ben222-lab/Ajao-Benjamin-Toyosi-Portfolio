import tasteHavenImage from '../assets/taste-haven.webp'
import eventoraImage from '../assets/eventora.webp'
import canvaCloneImage from '../assets/canva-clone.webp'

export const projects = [
  {
    title: 'Taste Haven',
    subtitle: 'Restaurant Management System',
    description:
      'A restaurant management system with live order tracking, order history and table management, built to help restaurants run their daily operations.',
    image: tasteHavenImage,
    tags: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Ben222-lab/Restaurants-Management-System',
    live: 'https://restaurants-management-system-kappa.vercel.app/',
  },
  {
    title: 'Eventora',
    subtitle: 'Full-Stack Marketplace',
    description:
      'A marketplace for booking event vendors in Nigeria, with provider profiles, secure Paystack payments, booking messages and an admin dashboard.',
    image: eventoraImage,
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com/Ben222-lab/eventora',
    live: 'https://eventora-lilac.vercel.app/',
  },
  {
    title: 'Canva Clone',
    subtitle: 'Design Platform Clone',
    description:
      'A Canva-inspired design landing page built to recreate the look and feel of a modern online design platform.',
    image: canvaCloneImage,
    tags: ['HTML', 'CSS',],
    github: 'https://github.com/Ben222-lab/Canva-Project',
  },
]
