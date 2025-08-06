'use client';

import React, { useContext } from 'react';


import { UserContext } from './Usercontext';
import Statedetailschart from './Statedetailschart';

function Dashboardpage() {
    const { userData } = useContext(UserContext);
    const totalUsers = userData.length;
    const totalmale = userData.filter((user: any) =>{
        return user.gender=="male"
    })
    const totalfemale = userData.filter((user: any) =>{

        return user.gender=="male"})
    const totalgraduates = userData.filter((user: any) => {
        if(user.university){
            return user.university

        }})
        const totalbloodgroup = userData.filter((user: any) => {
            if(user.bloodGroup){
                return user.bloodGroup
            }})
            const totalbloodgroupunique = [...new Set(totalbloodgroup.map((user: any) => user.bloodGroup))];
            const totalbloodgroupcount = totalbloodgroupunique.map((group: string) => {
                return {
                    group: group,
                    count: totalbloodgroup.filter((user: any) => user.bloodGroup === group).length
                }

                    
            
            })
        const universitylist = userData.map((user: any) =>user.university );
        const totaluniversity= [...new Set(universitylist)];
        const totaluniversitycount = totaluniversity.map((uni: string) => {
            return{
                university: uni,
                count: userData.filter((user: any) => user.university === uni).length
            }
        })
         const departmentlist = userData.map((user: any) =>user.company.department );
        const totaldepartment= [...new Set(departmentlist)];
        const totaldepartmentcount = totaldepartment.map((dep: string) => {
            return{
                department: dep,
                count: userData.filter((user: any) => user.company.department === dep).length
            }
        })
        console.log(totaldepartmentcount);
        const statelist = userData.map((user: any) =>user.address.state );
        const totalstate= [...new Set(statelist)];
        const totalstatecount = totalstate.map((state: string) => {
            return{
                state: state,
                count: userData.filter((user: any) => user.address.state === state).length
            }
        })
        console.log(totalstatecount);
        if(userData.length === 0){
            return <div className='w-full h-full flex justify-center items-center'> loading ....</div>
        }
           
            

    return (
        
        <div className='w-[85%]'>
          
             <div className="grid grid-cols-4 gap-4 p-5 w-full text-sm">
            <div className="flex flex-col justify-center items-center p-5 bg-sky-300">
                 <div>Total users</div>
                 <div className="text-2xl font-bold ">{totalUsers} </div>
            </div>
            <div className="flex flex-col justify-center items-center p-5 bg-amber-300">
                 <div>Male users</div>

                 <div className="text-2xl font-bold">{totalmale.length} </div>
               
            </div>
             <div className="flex flex-col justify-center items-center p-5 bg-pink-500">
                 <div>Female users</div>

                 <div className="text-2xl font-bold">{totalfemale.length} </div>
               
            </div>
            <div className="flex flex-col justify-center items-center p-5 bg-red-400">
                 <div>Total Gratuates</div>
                 <div className="text-2xl font-bold">{totalgraduates.length} </div>
            </div>
           
            
        </div>
        <div className=' flex min-w-full space-x-6 items-start'>
            <div className='flex-1/2 flex flex-col justify-center items-center h-fit  space-y-3 '>
            <div className='w-full flex flex-col justify-center items-center '>
                 <h2 className='font-extrabold m-2'>Blood details</h2>
                <table className='flex-1/2 table-auto border border-gray-300 w-full'>
                    <thead>
                        <tr className='bg-amber-200'>
                            <th className='px-2 py-1 border '>group</th>
                            <th className='px-2 py-1 border'>total user</th>
                        </tr>
                    </thead>
                   <tbody>
                    {
                        totalbloodgroupcount.map((group: { group: string; count: number },index:number) => {
                            return <tr key={index}>
                                <td className='px-2 py-1 border'>{group.group}</td>
                                <td className='px-2 py-1 border'>{group.count}</td>
                            </tr>
                        })
                    }
                    
                   </tbody>
                </table>

            </div>
            <div  className='w-full flex flex-col justify-center items-center '>
                 <h2 className='font-extrabold m-2'>department details</h2>
                <table className='flex-1/2 table-auto border border-gray-300 w-full'>
                 <thead>
                        <tr className='bg-amber-200'>
                            <th className='px-2 py-1 border'>department</th>
                            <th className='px-2 py-1 border'>total user</th>
                        </tr>
                    </thead>
                   
                   <tbody>
                    {
                        totaldepartmentcount.map((dep: { department: string; count: number },index:number) => {
                            return <tr key={index}>
                                <td className='px-2 py-1 border'>{dep.department}</td>
                                <td className='px-2 py-1 border'>{dep.count}</td>
                            </tr>
                        })
                    }
                    
                   </tbody>
                </table>

            </div>
               
               

            </div>
                        <div className='w-full flex flex-col justify-center items-center '>
                <h2 className='font-extrabold m-2'>university details</h2>
                <table className='table-auto border border-gray-300 w-full'>
                    <thead>
                        <tr className='bg-amber-200'>
                            <th className='px-2 py-1 border'>university</th>
                            <th className='px-2 py-1 border'>total user</th>
                        </tr>
                    </thead>
                   <tbody>
                    {
                        totaluniversitycount .map((uni: { university: string; count: number },index:number) => {
                            return <tr key={index}>
                                <td className='px-2 py-1 border'>{uni.university}</td>
                                <td className='px-2 py-1 border'>{uni.count}</td>
                            </tr>
                        })
                    }
                    
                   </tbody>
                </table>

            </div>

        </div>
         <div className='w-full flex flex-col justify-center items-center mb-5 '>
                <h2 className='font-extrabold m-2'>state details</h2>
                <table className='table-auto border border-gray-300 w-full'>
                    <thead>
                        <tr className='bg-amber-200'>
                            <th className='px-2 py-1 border'>State</th>
                            <th className='px-2 py-1 border'>total user</th>
                        </tr>
                    </thead>
                   <tbody>
                    {
                        totalstatecount .map((state: { state: string; count: number },index:number) => {
                            return <tr key={index}>
                                <td className='px-2 py-1 border'>{state.state}</td>
                                <td className='px-2 py-1 border'>{state.count}</td>
                            </tr>
                        })
                    }
                    
                   </tbody>
                </table>

            </div>
        </div>
       
    );
}

export default Dashboardpage;