"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { UserButton } from "@clerk/nextjs";
// identification type of menue of header
type Menue = {
  id: number;
  name: string;
  pathe: string;
}[];
// start header
function Header() {
  // get data of user
  const { isSignedIn } = useUser();
  const menue: Menue = [
    {
      id: 1,
      name: "Home",
      pathe: "/",
    },
    {
      id: 2,
      name: "About",
      pathe: "/about",
    },
    {
      id: 3,
      name: "Appointment",
      pathe: "/appointment",
    },
  ];
  return (
    // start-header
    <div
      className=" flex  justify-center  items-center gap-5  shadow-xl   flex-wrap
      py-3 
    md:justify-between  md:px-10 md:py-1.5 md:gap-3
    "
    >
      <div className="flex justify-center  items-center flex-wrap gap-1 md:gap-3  ">
        <img src={"/assets/logo.png"} alt="logo" width={90} height={90} />
        <ul className="navList flex justify-center items-center flex-wrap gap-5">
          {/* Alert Date fo menue */}
          {menue.map((menu) => (
            <Link key={menu.id} href={menu.pathe}>
              <li
                className=" text-lg font-semibold text-[#162456]
              hover:scale-110 transition-all duration-300 md:text-xl "
              >
                {menu.name}
              </li>
            </Link>
          ))}
        </ul>
      </div>
      {isSignedIn ? (
        <UserButton />
      ) : (
        <Link
          href={"/sign-in"}
          className="bg-[#162456] text-white  font-semibold cursor-pointer
        h-12 w-32 has-[>svg]:px-3 leading-10
        sm:h-8 sm:rounded-md sm:gap-1.5 sm:px-3 sm:has-[>svg]:px-2.5
        lg:h-10 lg:rounded-md lg:px-6 lg:has-[>svg]:px-4"
        >
          Get Start
        </Link>
      )}
    </div>
    // end-header
  );
}

export default Header;
