
"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";


export async function loginAction(prevState: any,formData: FormData) {
  const username = formData.get("username");
  const password = formData.get("password");
   
  try {
    const res = await fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    if (!res.ok) {
      return { message: "Login failed. Check credentials." };
    }

    const result = await res.json();
    console.log(result)
     
     if(result.accessToken){
      const cookieStore = await cookies();
       cookieStore.set("token",result.accessToken)

     }
    
    
    
    return { message: "Login successful!", token: result.token ,data:result};

  } catch (err) {
    return { message: "Something went wrong!" };
  }
}

export async function logoutAction() {
    const cookieStore = await cookies();
    cookieStore.delete('token');
    redirect('/'); }
