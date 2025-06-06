import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbars, PrivateRoute } from "./component";
import { protectedRoutes, publicRoutes } from "./data/routes";
import { message } from "antd";
import "./App.css";

const App = () => {
  return (
    <BrowserRouter>
      <div className="flex relative dark:bg-main-dark-bg">
        <div className="dark:bg-main-bg bg-main-bg min-h-screen  w-full">
          <div className="fixed bg-main-bg dark:bg-main-dark-bg z-30 w-full">
            <Navbars />
          </div>
          <div>
            <Routes>
              {/* Public routes */}
              {publicRoutes.map((route) => (
                <Route
                  key={route.path}
                  path={route.path}
                  element={route.element}
                />
              ))}

              {/* Protected routes */}
              <Route element={<PrivateRoute />}>
                {protectedRoutes.map((route) => (
                  <Route
                    key={route.path}
                    path={route.path}
                    element={route.element}
                  />
                ))}
              </Route>
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
};
message.config({
  top: 20,
  zIndex: 9999,
});
export default App;
