import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { NeurologyService } from './pages/NeurologyService';
import { Doctors } from './pages/Doctors';
import { Prices } from './pages/Prices';
import { Contacts } from './pages/Contacts';
import { Blog } from './pages/Blog';
import { BlogArticle } from './pages/BlogArticle';
import { NotFound } from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout><Home /></Layout>,
  },
  {
    path: '/about',
    element: <Layout><About /></Layout>,
  },
  {
    path: '/services',
    element: <Layout><Services /></Layout>,
  },
  {
    path: '/services/neurology',
    element: <Layout><NeurologyService /></Layout>,
  },
  {
    path: '/doctors',
    element: <Layout><Doctors /></Layout>,
  },
  {
    path: '/prices',
    element: <Layout><Prices /></Layout>,
  },
  {
    path: '/blog',
    element: <Layout><Blog /></Layout>,
  },
  {
    path: '/blog/how-to-prepare-for-mri',
    element: <Layout><BlogArticle /></Layout>,
  },
  {
    path: '/contacts',
    element: <Layout><Contacts /></Layout>,
  },
  {
    path: '*',
    element: <Layout><NotFound /></Layout>,
  },
]);
