import { createBrowserRouter } from "react-router";
import HomeLeyout from "../../layout/HomeLeyout";
import Home from "../../components/pages/Home";
import CategoryNews from "../../components/pages/CategoryNews";
import Login from "../../components/mainpage/Login";
import Register from "../../components/mainpage/Register";
import AuthLayout from "../../components/mainpage/AuthLayout";

import DataDetails from "../../components/DataDetails";
import PrivateRouter from "../../provider/PrivateRouter";






const 
router= createBrowserRouter([
    {
        path:"/",
        element:<HomeLeyout></HomeLeyout>,
        children:[
            {
                path:"",
                element:<Home></Home>,
            },
            {
                path:"/category/:id",
                element:<CategoryNews></CategoryNews>,
                loader:() => fetch("/news.json"),
            },                 
        ],
    },
    {
        path:"/auth",
        element:<AuthLayout></AuthLayout>,
        children:[
            {
                path:"/auth/login",
                element:<Login></Login>,
            },
            {
                path:"/auth/register",
                element:  <Register></Register>
            },
        ],
    },
    {
        path:"/news-details/:id",
       element:(
        <PrivateRouter>
            <DataDetails></DataDetails>
        </PrivateRouter>
       ),
       loader: () => fetch("/news.json",)
    },
     
    {
        path:"/*",
        element:<h2>Error404</h2>
    }
]);

export default router;