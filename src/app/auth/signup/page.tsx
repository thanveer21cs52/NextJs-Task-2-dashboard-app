'use client'
import Link from "next/link";
import { FormEvent } from "react";
import { useForm } from "react-hook-form";

function page() {
    const {register,handleSubmit,formState: { errors },getValues}=useForm()
    function submituser(){
        const name=getValues("name")
        alert(name)
        
        

    }

    return (
        <div className="flex justify-center items-center h-full">
             <form onSubmit={handleSubmit(submituser)}>
            <div className="flex flex-col p-4 space-y-4 items-center"> 
                <h2 className="text-3xl font-extrabold">Sign up</h2>
                <label htmlFor="username">
                    name:
                    <input type="name" placeholder="password" className="m-2 p-1" {...register("name")}/>
                </label>
                <label htmlFor="username">
                    email :
                    <input type="text" placeholder="user name" className="m-2 p-1"  {...register("email")}/>
                </label>
                <label htmlFor="username">
                    password:
                    <input type="password" placeholder="password" className="m-2 p-1"  {...register("password")}/>
                </label>
                <label htmlFor="username">
                    confirm password: 
                    <input type="password" placeholder="password" className="m-2 p-1"  {...register("confirm-password")}/>
                </label>
                <button className="bg-black text-white px-2 py-1">signup</button>
                <p className="text-white">new here means <Link href="/auth/login" className="text-black underline">login</Link></p>
            </div>
            </form>
        </div>
        
    );
}

export default page;