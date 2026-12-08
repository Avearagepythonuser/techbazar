import { createBrowserRouter, RouterProvider } from 'react-router'
import './App.css'
import { Products } from './pages/Products'
import { Layout } from './components/Layout'
import { Login } from './pages/Login'
import { Home } from './pages/Home'
import { UserProvider } from './context/userContext'

function App() {

  const myRouter = createBrowserRouter([{
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "products", element: <Products /> },
      { path: "login", element: <Login /> }
    ]
  }])


  return (
    <UserProvider>
      <RouterProvider router={myRouter} />
    </UserProvider>
  )
}

export default App
