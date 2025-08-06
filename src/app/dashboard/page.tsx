import Dashboardpage from "./components/Dashboardpage";

import Fetchusersdata from "./components/Fetchusersdata";


function Page() {
    console.log("Dashboard page loaded");
    
    
    return (
        <div className="h-full flex justify-center items-center">
        <Fetchusersdata />
          <Dashboardpage/>
        </div> 
    );
}

export default Page;