"use client"

import LogOut from "../actions/logout"

export default function DeleteButton(){
    return(
        <button className="bg-red-600 px-3 py-2 cursor-pointer"
         onClick={ async () => {
            await LogOut();
        }}>Logout</button>
    )
}