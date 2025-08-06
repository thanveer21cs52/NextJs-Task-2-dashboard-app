import Fetchusersdata from "../components/Fetchusersdata";
import Userspage from "../components/Userspage";



function Page() {
    return (
        <div className="flex justify-center items-center   mx-10 mt-4  ">
                <Fetchusersdata />
            <Userspage/>
            
        </div>
    );
}

export default Page;

