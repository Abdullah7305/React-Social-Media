import { createBrowserRouter } from 'react-router-dom'
import RootLayout from '../Layouts/RootLayout'
import Home from '../Pages/Home'
import Profile from '../Pages/Profile'
import Messages from '../Pages/Messages'
import Setting from '../Pages/Setting'
import Login from '../Pages/Login'
import Signup from '../Pages/Signup'
import ProtectedRoute from './ProtectedRoute'

export const router = createBrowserRouter([
    {
        path: '/',
        element: <ProtectedRoute />,
        children: [
            {
                path: '/',
                element: <RootLayout />,
                children: [
            { index: true, element: <Home /> },
            { path: 'profile', element: <Profile /> },
            { path: 'profile/:userId', element: <Profile /> },
            { path: 'messages', element: <Messages /> },
                    { path: 'setting', element: <Setting /> }
                ]
            }
        ]
    },
    {
        path: '/',
        children: [
            { path: 'login', element: < Login /> },
            { path: 'signup', element: < Signup /> }
        ]
    }
])