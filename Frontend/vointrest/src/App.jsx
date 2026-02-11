import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Toaster } from "react-hot-toast";
// import { useSelector } from "react-redux";

import Publiclayout from "./Components/Publiclayout/Publiclayout.jsx";
import Login from "./Components/Publiclayout/Components/Login.jsx";
import Signup from "./Components/Publiclayout/Components/Signup.jsx";
import Userlayout from "./Components/Userlayout/Userlayout.jsx";
import Feed from "./Components/Userlayout/Components/Feed.jsx";
import Profile from "./Components/Userlayout/Components/Profile.jsx";
// import ProtectedRoute from "./Components/Userlayout/Components/ProtectedRoute.jsx";

function App() {
  const appRouter = createBrowserRouter([
      {
        path: "/",
        element: <Publiclayout />,
      },
    
    {
            path: "/login",
            element: <Login />
        } 
        ,{
          path: "/signup",
              element: <Signup />
          
        } ,  
    {
            path: "/home",
            element: <Userlayout/>,
            children:[
                {
                    path:"",
                    element:<Feed/>
                },
                {
                    path:"profile/:id",
                    element:<Profile/>
                }
            ]
        },
       
    ])
    return (
        <div>
            <RouterProvider router={appRouter} />
            <Toaster/>
        </div>
    )
}

export default App;
