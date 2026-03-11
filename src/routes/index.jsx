import { createBrowserRouter } from "react-router-dom";
import Template from "../Template";
import App from "../App";
import KabKotaPage from "../pages/KabKotaPage";
import CariKodePos from "../pages/CodePosPage";
import ProvPage from "../pages/ProvPage";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Template/>,

        children: [
            {
                path: "/",
                element: <App />,
            }, {
                path: "/Provinsi",
                element: <ProvPage />
            },{
                path: "/KabKota/:kabkotaId",
                element: <KabKotaPage />
            }, {
                path: "/KodePos",
                element: <CariKodePos />
            }
        ]
    }
])