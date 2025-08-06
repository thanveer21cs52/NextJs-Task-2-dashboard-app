'use client'

import Link from "next/link";
import Searchbox from "./Searchbox";
import Signout, { Dashboard } from "./Icons";
import {Home} from "./Icons";
import { logoutAction } from "@/app/auth/login/actions";
import { usePathname } from "next/navigation";




function Dashboardnav() {
    const path=usePathname()
    return (
        <div className=" w-full flex bg-orange-300 justify-between p-3 ">
            <div className="flex justify-start items-center space-x-2 min-w-fit w-1/6 font-semibold font-sans ">

                 
                 <Link href="/dashboard/profile" className={`${path=="/dashboard/profile"?"cursor-pointer text-white":"cursor-pointer"}`}>Profile</Link>
            <Link href="/dashboard" className={`${path=="/dashboard"?"cursor-pointer text-white":"cursor-pointer"}`}>Dashboard</Link>
            <Link href="/dashboard/users" className={`${path=="/dashboard/users"?"cursor-pointer text-white":"cursor-pointer"}`}>Users</Link>

            </div>
          
            <div className="w-2/6  flex justify-end items-center space-x-3">
            
               <Searchbox/>
               <button className="bg-amber-50 text-black px-4 py-2 rounded-2xl text-sm cursor-pointer" onClick={logoutAction}>
                <Signout/>
               </button>
            </div>

            
        </div>
    );
}

export default Dashboardnav;