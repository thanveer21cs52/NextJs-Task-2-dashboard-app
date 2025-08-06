"use client";

import Link from "next/link";
import { useActionState } from "react";
import { loginAction } from "./actions";


function Page() {
  const [state, formAction, isPending] = useActionState(loginAction, null);

  return (
    <div className="flex justify-center items-center h-screen">
      <form action={formAction} className="w-1/4">
        <div className="flex flex-col p-4 space-y-6">
          <h2 className="text-3xl font-extrabold text-end">Log in</h2>

          <label htmlFor="username" className="flex flex-col w-full space-y-2">
            <div>Username:</div>
            <input
              type="text"
              name="username"
              placeholder="Enter username"
              className="border-black border-2 p-1"
            />
          </label>

          <label htmlFor="password" className="flex flex-col w-full space-y-2">
            <div>Password:</div>
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              className="border-black border-2 p-1"
            />
          </label>

          <button className="bg-black text-white px-2 py-1" type="submit">
            {isPending ? "Logging in..." : "Login"}
          </button>

          {/* Display login result (success or error) */}
          {state && <p className="text-red-500">{state.message}</p>}
        </div>
      </form>
    </div>
  );
}

export default Page;
