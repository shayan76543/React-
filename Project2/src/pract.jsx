import { useCallback, useEffect, useRef, useState } from "react"

function pract(){
    const [length,setLength]=useState(8)
    const [charAllowed,setChar]=useState(false)
    const [password,setPassword]=useState('')
    const [numberAllowed,setNumber]=useState(false)
    const reference=useRef(null)
    const passwordGenerator= useCallback(()=>{
        const password="";
        const str="ABCDEFGHIGKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
        const number="123456789";
        const char="!@#$%^&*()_+';?><";
        if (numberAllowed) password+=number;
        if (charAllowed) password+=char;
        for (let i = 0; i < array.length; i++) {
            let char=Math.floor(Math.random()*length.str)
            password+=str.charAt(char)
        }
        setPassword(password)
    },[length,charAllowed,numberAllowed])
    useEffect(()=>{passwordGenerator()},[passwordGenerator,length,numberAllowed,charAllowed]) 
}
// take a reference of password put in a button
export default pract