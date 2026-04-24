"use client";

import { authClient } from "@/lib/auth-client";
import { Button } from "@heroui/react";
import Link from "next/link";
import React from "react";

const Navbar = () => {
  const { data: session } = authClient.useSession();

  const user = session?.user;

  const handleSignOut = () => {
    authClient.signOut();
  };

  return (
    <div className="border p-5 bg-zinc-700 flex justify-between items-center">
      <div>
        <h3 className="font-bold text-white">Logo</h3>
      </div>
      <div className="flex justify-center gap-5">
        <Link href={"/server-action"} className="font-semibold text-white">
          ServerAction
        </Link>
        <Link href={"/"} className="font-semibold text-white">
          Home
        </Link>
        <Link href={"/models"} className="font-semibold text-white">
          Models
        </Link>
        <Link href={"/signup"} className="font-semibold text-white">
          SignUp
        </Link>

        <div>
          {user ? (
            <>
              <h2 className="text-white font-bold">Hi, {user.name}</h2>
              <Button onClick={handleSignOut} variant="danger">
                SignOut
              </Button>
            </>
          ) : (
            <>
              <Link href={"/signin"} className="font-semibold text-white">
                SignIn
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
