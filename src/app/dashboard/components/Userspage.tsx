"use client";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faForward,faBackward } from '@fortawesome/free-solid-svg-icons';
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useContext, useEffect, useState } from "react";
import { SearchContext } from "./Searchcontext";
import { UserContext } from "./Usercontext";

async function fetchusers() {
  const res = await fetch("https://dummyjson.com/users");
  const result = await res.json();
  return result.users;
}

function Userspage() {
  const [page,setpage] = useState(0);

  const {searchValue} = useContext(SearchContext);
  const { userData, setUserData } = useContext(UserContext);
  useEffect(()=>{
    console.log(userData)

  },[userData])
  


 

 
  const filteredData = userData.filter((user:any)=>(
    user.firstName.toLowerCase().includes(searchValue.toLowerCase()) || user.email.toLowerCase().includes(searchValue.toLowerCase())
  ))
  if(userData.length==0){
    return <div>loading..</div>
  }

 


  return (
    <div className=' flex flex-col justify-start items-center w-[80%]  space-y-4   '>
      <h2 className='font-extrabold text-2xl '>Welcome to users details</h2>

      {filteredData.length > 0 && (
        <table className="min-w-full table-auto border border-gray-300  ">
          <thead className="bg-amber-200">
            <tr>
           
              <th className="px-4 py-2 border">user id</th>
              <th className="px-4 py-2 border">firstname</th>
              <th className="px-4 py-2 border">lastname</th>
           
              <th className="px-4 py-2 border ">gender</th>

           
              <th className="px-4 py-2 border">email</th>

             
              <th className="px-4 py-2 border">Details</th>
            </tr>
          </thead>
          <tbody className="text-gray-700">
            {filteredData.map(
              (user: {
                id: number;
                firstName: string;
                lastName: string;
                email: string;
                phone: string;
                gender: string;
                age: number;
                birthDate: string;
              },index:number) => {
               
                if( page * 10 <= index && (page+1) * 10 > index ) {
                   return <tr key={user.id}>
                
                  <td className="px-4 py-2 border">{user.id}</td>
                  <td className="px-4 py-2 border"> {user.firstName}</td>
                  <td className="px-4 py-2 border">{user.lastName}</td>
                
                  <td className="px-4 py-2 border">{user.gender}</td>

                
                  <td className="px-4 py-2 border">{user.email}</td>

                 
                  <td className="px-4 py-2 border text-center p-1">
                    <Link href={`/dashboard/users/${user.id}`} className='text-amber-500 px-2 py-2 rounded-lg '> View more </Link>
                  </td>
                </tr>
                }
               
              }
            )}
          </tbody>
        </table>
      ) 
      // : (
      //   <div>no more data</div>
      // )
      }
      {
        filteredData.length > 9 && 
        <div className="mt-2 px-2 flex justify-between w-full">
        <button onClick={()=>{
        if(page > 0){
          setpage(page-1);
        }
      }} className={`${page > 0 ?'text-amber-300': 'text-amber-100'}`}>
        <FontAwesomeIcon icon={faBackward} />
      </button>
      <div>
         {(page*10)+1}-{(page+1)*10} of {filteredData.length}  page:{page+1}
      </div>
        <button onClick={()=>{
        if((page+1)*10 < filteredData.length){
          setpage(page+1);
        }
        
      }} className={`${(page+1)*10 < filteredData.length ?'text-amber-300': 'text-amber-100'}`}>
        <FontAwesomeIcon icon={faForward} />
      </button>
      
      


      </div>

      }
      
   
      
    </div>
  
  );
}

export default Userspage;
