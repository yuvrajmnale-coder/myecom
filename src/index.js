 import React from 'react';
 import ReactDOM from 'react-dom/client';
 import './index.css';
 import reportWebVitals from './reportWebVitals';
import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './Component/Home';
// import About from './Component/About';
// import Contact from './Component/Contact';
import Login from './Component/Login';
import Reg from './Component/Reg';
// import Product from './Component/Product';
import { RouterProvider } from "react-router-dom";
import Errorpage from './Component/Errorpage';
import { createBrowserRouter } from 'react-router-dom';
import Nav from './Component/Nav';
import Productd from './Component/Productd';
import ThemeProvider from './context/ThemeContext';
// import "https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css";


const About=React.lazy(()=>import('./Component/About'));
const contact = React.lazy(()=>import('./Component/Contact'));


const router = createBrowserRouter([
    {
        path:"/",
        element:<Nav/>,
        errorElement:<Errorpage/>,
        children:[
            {
                index:"/home",
                element:<Home/>
            },
            {
                path:"/home",
                element:<Home/>
            },
            {
                path:"/reg",
                element:<Reg/>
            },
            {
            },
            {
                path:"/about",
                element:<React.Suspense>
                    <About/>
                </React.Suspense>
            },
            {
                path:"/contact",
                element:<React.Suspense>
                    <contact/>
                </React.Suspense>
            },
            {
            },
            {
                path:"/product",
                element:<product/>
            },
            {
                path:"/productd/:id",
                element:<Productd/>
            },
            {
                path:"/login",
                element:<Login/>
            },
            {
                path:"/nav",
                element:<Nav/>
            }



        ]
    },
    
]);


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(


    <ThemeProvider>
        <RouterProvider router={router}/>
    </ThemeProvider>
    

);

reportWebVitals();
