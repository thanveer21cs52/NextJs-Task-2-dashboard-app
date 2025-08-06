// import Link from "next/link";
// import { Backward } from "../dashboard/components/Icons";

// function Singleuserdatadetails({userdata}:any) {
//     return (
//                <div className="w-full h-full flex flex-col justify-center items-center  px-3 pt-2 ">
//                 <div className="w-full p-3 text-lg">
//                     <Link href={"/dashboard/users"} className="border-black border-2 px-2  py-1 rounded-lg">
//                         <Backward/>
//                     </Link>

//                 </div>

//             {userdata ?<div className="flex justify-center space-x-5  mt-3 w-full ">
//                 <div className="flex flex-col space-y-2">
//                     <h2 className="font-extrabold">User details:</h2>
//                 <table>

//                 <tbody className="min-w-full table-auto border border-gray-300 w-[80%]">
//                     <tr>
//                         <th className="px-4 py-2 border bg-amber-200">user id</th>
//                         <td className="px-4 py-2 border">{userdata.id}</td>
//                     </tr>
//                     <tr>
//                         <th className="px-4 py-2 border bg-amber-200">first name</th>
//                         <td className="px-4 py-2 border">{userdata.firstName}</td>
//                     </tr>
//                     <tr>
//                         <th className="px-4 py-2 border bg-amber-200">last name</th>
//                         <td className="px-4 py-2 border">{userdata.lastName}</td>
//                     </tr>
//                      <tr>
//                         <th className="px-4 py-2 border bg-amber-200">email</th>
//                         <td className="px-4 py-2 border ">{userdata.email}</td>
//                     </tr>
//                      <tr>
//                         <th className="px-4 py-2 border bg-amber-200">phone</th>
//                         <td className="px-4 py-2 border">{userdata.phone}</td>
//                     </tr>
//                      <tr>
//                         <th className="px-4 py-2 border bg-amber-200">address</th>
//                         <td className="px-4 py-2 border">
//                             {userdata.address.address},{userdata.address.city}, {userdata.address.state}, {userdata.address.stateCode}
//                         </td>
//                     </tr>
//                    <tr>
//                         <th className="px-4 py-2 border bg-amber-200">country</th>
//                         <td className="px-4 py-2 border">{userdata.address.country}</td>
//                     </tr>
//                     <tr>
//                         <th className="px-4 py-2 border bg-amber-200">age</th>
//                         <td className="px-4 py-2 border">{userdata.age}</td>
//                     </tr>
//                      <tr>
//                         <th className="px-4 py-2 border bg-amber-200">gender</th>
//                         <td className="px-4 py-2 border">{userdata.gender}</td>
//                     </tr>
                 
//                 </tbody>
//             </table>

//                 </div>
//                 <div className="flex flex-col space-y-2">
//                     <h2 className="font-extrabold">Company details:</h2>
//             <table>

//                 <tbody className="min-w-full table-auto border border-gray-300 w-[70%]">
//                     <tr>
//                         <th className="px-4 py-2 border bg-amber-200"> name</th>
//                         <td className="px-4 py-2 border">{userdata.company.name}</td>
//                     </tr>
//                     <tr>
//                         <th className="px-4 py-2 border bg-amber-200">department</th>
//                         <td className="px-4 py-2 border">{userdata.company.department}</td>
//                     </tr>
//                      <tr>
//                         <th className="px-4 py-2 border bg-amber-200">job title</th>
//                         <td className="px-4 py-2 border">{userdata.company.title}</td>
//                     </tr>
                   
//                      <tr>
//                         <th className="px-4 py-2 border bg-amber-200">address</th>
//                         <td className="px-4 py-2 border ">
//                             {userdata.company.address.address},{userdata.company.address.city}, {userdata.company.address.state}, {userdata.company.address.stateCode}
//                         </td>
//                     </tr>
                
//                 </tbody>
//             </table>

//                 </div>
                

            



//             </div>:
            
//             <div>no more userdata data</div>}
            
          
//         </div>
//     );
// }

// export default Singleuserdatadetails;



import Link from "next/link";
import { Backward } from "../dashboard/components/Icons";

function Singleuserdatadetails({ userdata }: any) {
  return (
    <div className="w-full h-full flex   px-4 py-6 space-y-6 ">
    
      <div className=" flex-1/12">
        <Link
          href="/dashboard/users"
          className="inline-flex items-center space-x-2 border border-black px-3 py-1 rounded-sm text-sm bg-amber-200 hover:bg-amber-300 hover:text-black transition"
        >
          <Backward/>
          <span>Back</span>
        </Link>
      </div>

      {userdata ? (
        <div className="flex-11/12 flex flex-col gap-6 mb-6 justify-center items-center ">
        
          <div className="w-[50%] rounded-sm p-6 px-10 space-y-3 border bg-amber-50  ">
            <h2 className="text-xl font-bold text-gray-800  pb-2">User Details</h2>

            <div className="space-y-2">
              <Detail label="User ID" value={userdata.id} />
              <Detail label="First Name" value={userdata.firstName} />
              <Detail label="Last Name" value={userdata.lastName} />
              <Detail label="Email" value={userdata.email} />
              <Detail label="Phone" value={userdata.phone} />
              <Detail
                label="Address"
                value={`${userdata.address.address}, ${userdata.address.city}, ${userdata.address.state}, ${userdata.address.stateCode}`}
              />
              <Detail label="Country" value={userdata.address.country} />
              <Detail label="Age" value={userdata.age} />
              <Detail label="Gender" value={userdata.gender} />
            </div>
            <div className="flex-1 rounded-sm py-4 px-6 space-y-3 border bg-amber-100">
            <h2 className="text-xl font-bold text-gray-800  pb-2">Company Details</h2>

            <div className="space-y-2">
              <Detail label="Company Name" value={userdata.company.name} />
              <Detail label="Department" value={userdata.company.department} />
              <Detail label="Job Title" value={userdata.company.title} />
              <Detail
                label="Company Address"
                value={`${userdata.company.address.address}, ${userdata.company.address.city}, ${userdata.company.address.state}, ${userdata.company.address.stateCode}`}
              />
            </div>
          </div>
        </div>
          </div>

      
          
      ) : (
        <div className="text-red-600 font-semibold">No user data found.</div>
      )}
    </div>
  );
}


function Detail({ label, value }: { label: string; value: any }) {
  return (
    <div className="">
      <span className="font-semibold ">{label}:</span>{" "}
      <span className="text-gray-600">{value}</span>
    </div>
  );
}

export default Singleuserdatadetails;
