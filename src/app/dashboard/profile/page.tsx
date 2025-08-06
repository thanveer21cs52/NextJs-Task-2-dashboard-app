"use client"


import { useContext } from "react";
import { ProfileContext } from "@/app/components/Profilecontext";
import Image from "next/image";


function page() {
    const {profileData}=useContext(ProfileContext)
    
    const userdata=profileData
  const data=profileData
  console.log(profileData)
    return (
        <div className="flex flex-col space-y-2 h-full justify-center items-center my-5 ">
                    <h2 className="font-extrabold text-xl">Profile details:</h2>
                    <div className="flex w-[40%] bg-orange-100 border border-black rounded-md space-x-5">
                      <div className="flex items-center w-[30%] h-[200px]  justify-center">
  {/* <Image src={userdata.image} alt={userdata.id} fill className="object-cover" /> */}
  <img src={userdata.image}  alt={userdata.firstName} />
</div>
                        <div className=" flex flex-col space-y-2 py-4">

                
                    <p>
                        <span className="font-extrabold ">User id: </span>{userdata.id}
                    </p>
                    <p>
                        <span className="font-extrabold ">Firstname: </span>{userdata.firstName}
                    </p>
                    <p>
                       <span className="font-extrabold ">Lastname: </span>{userdata.lastName}
                    </p>
                     <p>
                    <span className="font-extrabold ">Email: </span>{userdata.email}
                    </p>
                
                   
                 
                  
                     <p>
                      <span className="font-extrabold ">Gender: </span>{userdata.gender}
                    </p>
                 
                
            </div>

                    </div>
                
            </div>
    );
}

export default page;