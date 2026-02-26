import { Outlet } from "react-router-dom"
import Header from "../../pages/header";



const MainLayout = ()=>{
    return (
        <>
        <Header/>
        <Outlet/>
        </>
    )
}

export default  MainLayout;