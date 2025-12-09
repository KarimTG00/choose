import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import { Preferences } from "./pages/preferences";
import { Feeds } from "./pages/Feed";
import { Single } from "./pages/SinglePage";
import { Header } from "./components/header";
import { Footer } from "./components/footer";
import { Home } from "./pages/home";
function Layout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/feeds/:id",
        element: <Feeds />,
      },
      {
        path: "/single/:id",
        element: <Single />,
      },
    ],
  },
  {
    path: "/preference",
    element: <Preferences />,
  },
]);

function App() {
  return (
    <>
      <div className="bg-gray-50 w-full h-screen text-gray-700 overflow-x-hidden">
        <RouterProvider router={router} />
      </div>
    </>
  );
}

export default App;
