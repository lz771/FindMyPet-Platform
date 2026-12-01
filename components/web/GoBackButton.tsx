"use client"

import { ChevronsLeftIcon } from "lucide-react";
import { useRouter } from 'next/navigation'

export default function GoBackButon({text}: {text:string}) {
    const router = useRouter();
    return(
        <button className="go-back-btn" onClick={()=> router.back()}><ChevronsLeftIcon/>{text}</button>
    )
}