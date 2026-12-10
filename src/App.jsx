import { createBrowserRouter, RouterProvider } from 'react-router'
import './App.css'
import { Products } from './pages/Products'
import { Layout } from './components/Layout'
import { Login } from './pages/Login'
import { Home } from './pages/Home'
import { UserProvider } from './context/UserContext'
import { AddProduct } from './pages/AddProduct'
import { CategProvider } from './context/CategContext'
import { ProtectedRoute } from './components/ProtectedRoute'

function App() {

  const myRouter = createBrowserRouter([{
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "products", element: <Products /> },
      { path: "login", element: <Login /> },
      {
        element: <ProtectedRoute />, children: [
          { path: "addProduct", element: <AddProduct /> }
        ]
      }
    ]
  }])


  return (
    <CategProvider>
      <UserProvider>
        <RouterProvider router={myRouter} />
      </UserProvider>
    </CategProvider>
  )
}

export default App
