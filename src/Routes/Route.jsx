import { createBrowserRouter } from "react-router";
import Root from "../Layout/Root";
import Home from "../Pages/Home.Jsx";
import About from "../Pages/About";
import Login from "../Component/Login/Login";

const router = createBrowserRouter([
    {
        path: "/",
        errorElement: <h1>This is Error Pages</h1>,
        Component: Root,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path: '/about',
                Component: About
            },
            {
                path: '/login',
                Component: Login
            }
        ]
    },
])
export default router