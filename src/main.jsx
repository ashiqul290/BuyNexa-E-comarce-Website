import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import ContextFile from './Context/ContextFile.jsx';
import About from './Components/About.jsx';
import Contact from './Components/Contact.jsx';
import AllDetailsProdect from './Components/Ui/AllDetailsProdect.jsx';
import SignIn from './Components/Sign/SignIn.jsx';
import SignUp from './Components/Sign/SignUp.jsx';
import ReviwProductDress from './Components/ReviwProductDress.jsx';
import CartHistry from './Components/CartHistry.jsx';


const router = createBrowserRouter([
  {
    path: "/BuyNexa-E-comarce-Website",
    element: <App />,
  },
  {
    path: "/contact",
    element: <Contact /> ,
  },
  {
    path: "/Margarine-&-Spread",
    element: <AllDetailsProdect /> ,
  },
  {
    path: "/signup",
    element: <SignUp /> ,
  },
  {
    path: "/signin",
    element: <SignIn /> ,
  },
  {
    path: "/reviwProductDress",
    element: <ReviwProductDress /> ,
  },
  {
    path: "/carthistry",
    element: <CartHistry /> ,
  },
]);


createRoot(document.getElementById('root')).render(
  <ContextFile>
    <RouterProvider  router={router}/>
  </ContextFile>,
)
