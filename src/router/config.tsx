
import { RouteObject } from 'react-router-dom';
import { lazy } from 'react';

const Home = lazy(() => import('../pages/home/page'));
const Scorekeeper = lazy(() => import('../pages/scorekeeper/page'));
const Simulator = lazy(() => import('../pages/simulator/page'));
const Guide = lazy(() => import('../pages/guide/page'));
const Settings = lazy(() => import('../pages/settings/page'));
const Theme = lazy(() => import('../pages/theme/page'));
const NotFound = lazy(() => import('../pages/NotFound'));

const routes: RouteObject[] = [
  {
    path: '/',
    element: <Home />
  },
  {
    path: '/scorekeeper',
    element: <Scorekeeper />
  },
  {
    path: '/simulator',
    element: <Simulator />
  },
  {
    path: '/guide',
    element: <Guide />
  },
  {
    path: '/settings',
    element: <Settings />
  },
  {
    path: '/theme',
    element: <Theme />
  },
  {
    path: '*',
    element: <NotFound />
  }
];

export default routes;
