// routes.js
import { Dashboard, Forum, Inspection, Products, Calendar, Kanban, ColorPicker, Line, Pie, Bar, Area, SignIn } from '../pages';

export const protectedRoutes = [
  { path: '/dashboard', element: <Dashboard /> },
  { path: '/inspection', element: <Inspection /> },
  { path: '/forum', element: <Forum /> },
  { path: '/products', element: <Products /> },
];

export const publicRoutes = [
  { path: '/signin', element: <SignIn /> },
  { path: '/signout', element: <SignIn /> },
];