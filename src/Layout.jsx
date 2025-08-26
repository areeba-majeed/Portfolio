// Layout.jsx
import React from 'react'
import Head from './CV/Header.jsx'
import Foot from './CV/Footer.jsx'
import { Outlet } from 'react-router-dom'

export default function Layout(){
    return(
        <div className="w-full min-h-screen bg-[#1a1025]">
            <Head/>
            <Outlet/>
            <Foot/>
        </div>
    )
}
