import Singleuserdatadetails from "@/app/components/Singleuserdetails";

type paramstype = {
    params:{
         id: string;

    }
   
}


   async function Page({params}:{ params: Promise<{ id: string }> }) {
    let user = null;
    const {id}=await params
    try{
        const res = await fetch(`https://dummyjson.com/users/${id}`, {
            next: { revalidate: 60 },
        });
        if (!res.ok) {
            throw new Error("Failed to fetch user data");
        }
        user = await res.json();
        
    }
    catch (error) {
        console.error("Error fetching user data:", error);
    }
    finally {
        console.log("User data fetched successfully");
    }
    
    return (
        <div className="flex flex-col items-center justify-start h-full">
            <Singleuserdatadetails userdata={user} />
        </div>
    );
}

export default Page;