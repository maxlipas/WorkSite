import { useState } from "react"
import classes from "../Modal4/Modal4.module.scss"

export default function Modal4({onClose, children, onSwitch}){
    return(
        <>
            <div className={classes.fon}>
                <div className={classes.okoshko} onClick={(e)=>{
                if (e.target === e.currentTarget){
                    onClose()
                    console.log("click")
                }
            }}>
                    {children}
                </div>
            </div>
        </>
    )
}