import { createBrowserRouter } from "react-router";
import Root from "../Layouts/Root";
import Home from "../Pages/Home";
import Login from "../Pages/Authentication/Login";
import Register from "../Pages/Authentication/Register";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path:'login',
        element:<Login/>
      },
      {
        path:'register',
        element:<Register/>
      },
    ],
  },
  {
    path:'dashboard',
    element:<p>dashboard</p>,
    children:[
      {
        index:true,
        element:<p>dashboard overview</p>
      }
    ]
  }
]);

export default router;
