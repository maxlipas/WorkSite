import classes from "../Header2/Header2.module.scss"
import { Photo } from "../Photo.js"
import { NavLink } from 'react-router-dom';
import React, { useState } from "react";
export default function Header2(){
    const active = ({isActive}) => `${classes.put} ${isActive ? classes.zelenka : ""}`
    return(
        <>
        <header>
            <nav>
                <NavLink to='/Page1' className={active}>
                <img src={Photo.igor}></img>
                </NavLink>
                <li>
                    <NavLink to='/Page2' className={active}>
                    <h1>Биржа</h1>
                    </NavLink>
                    <NavLink className={classes.Menu}>
                    <h1>Ворки</h1>
                    </NavLink>
                    <NavLink className={classes.Menu}>
                    <h1>Конкурсы</h1>
                    </NavLink>
                    <NavLink className={classes.Menu}>
                    <h1>Создать заказ</h1>
                    </NavLink>
                </li>
                <div className={classes.kovrik}>
                    <img src={Photo.star}></img>
                    <img src={Photo.kolokol}></img>
                    <img src={Photo.chat}></img>
                    <p>Ернар Ибрагимов</p>
                    <NavLink to='/Page3' className={active}><img src={Photo.chur}></img></NavLink>
                    <h1>˅</h1>
                </div>
            </nav>
        </header>
        </>
    )
}