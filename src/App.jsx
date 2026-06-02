import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Header from "./components/header";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Layout from "./components/Layout";

const router = createBrowserRouter([
 {
  element:<Layout />,
  children:[
    {
      path:"/",
      element:<Home />
    },
    {
      path:"/about",
      element:<About></About>
    },
    {
      path:"/contact",
      element:<Contact />
    }
  ]
 }


]);

export default function App() {
  return (
   <RouterProvider router={router} />
  );
}
