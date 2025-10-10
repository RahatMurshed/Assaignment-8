import React, { Suspense } from 'react';
import { createBrowserRouter } from "react-router";
import Root from '../Root/Root';
import Home from '../Pages/Home/Home';
import Apps from '../Pages/Apps/Apps';
import Installation from '../Pages/Installation/Installation';
import ErrorPage from '../Pages/ErrorPage/ErrorPage';
import AppADetails from '../Pages/AppADetails/AppADetails';




export const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <ErrorPage/>,
    Component: Root,
    children:[
        {
            index:true,
            loader: () => fetch('/appData1.json'),
            path:'/',
            Component:Home,
        },
        {
            path:"/apps",
            Component: Apps,
         
        },
        {
            path:"/installation",
            Component: Installation,
        },
         {
          path:"/apps/:id",
          
          loader:() => fetch('/appData2.json'),
          Component: AppADetails,
          errorElement: <h1>jietbnjtbngj</h1>
          
        },
        
    ]
  },
]);