import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx';
import { BrowserRouter, Routes, Route, Navigate, RouterProvider, createRoutesFromElements, createBrowserRouter } from 'react-router';
import AboutUs from './AboutUs.jsx';
import ContactUs from './ContactUs.jsx';
import Home from './Home.jsx';
import NoPageFound from './NoPageFound.jsx';

/*createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<Home />} />
          <Route path="/aboutUs" element={<AboutUs />} />
          <Route path="/contactUs" element={<ContactUs />}>
            <Route path="a" element={<h1>a</h1>} />
            <Route path="b" element={<h1>b</h1>} />
          </Route>
          <Route path="*" element={<NoPageFound />} />
          {/*<Route path="*" element = {<Navigate to="/" replace/>} />* /}
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)*/

/*const router = createBrowserRouter(createRoutesFromElements(
  <Route path="/" element={<App />}>
    <Route index element={<Home />} />
    <Route path="/aboutUs" element={<AboutUs />} />
    <Route path="/contactUs" element={<ContactUs />}>
      <Route path="a" element={<h1>a</h1>} />
      <Route path="b" element={<h1>b</h1>} />
    </Route>
    <Route path="*" element={<NoPageFound />} />
    {/*<Route path="*" element = {<Navigate to="/" replace/>} />* /}
  </Route>
));*/

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: "/aboutUs",
        element: <AboutUs />
      },
      {
        path: "/contactUs",
        element: <ContactUs />
      },
      {
        path: "*",
        element: <NoPageFound />
      }
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
