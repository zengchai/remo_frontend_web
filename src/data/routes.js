// routes.js
import {
  Dashboard,
  Forum,
  Inspection,
  Products,
  ListingDetails,
  SignIn,
  InspectionDetails,
  ReviewDetails
} from "../pages";

export const protectedRoutes = [
  { path: "/dashboard", element: <Dashboard /> },
  { path: "/inspection", element: <Inspection /> },
  { path: "/forum", element: <Forum /> },
  { path: "/products", element: <Products /> },
  { path: "/listing/:id", element: <ListingDetails /> },
  { path: "/inspection/:id", element: <InspectionDetails /> },
  { path: "/review/:id", element: <ReviewDetails /> },
];

export const publicRoutes = [
  { path: "/signin", element: <SignIn /> },
  { path: "/signout", element: <SignIn /> },
];
