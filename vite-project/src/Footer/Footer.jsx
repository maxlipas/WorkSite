import { Link, Navigate, NavLink, useSearchParams, } from "react-router-dom"
import classes from "../Footer/Footer.module.scss"
import { Photo } from "../Photo.js"
import React, { useState } from "react";
export default function Footer(){

    return(
        <>
        <footer>
            <div className={classes.glavniy}>
                <div className={classes.polosa}>
                    <div className={classes.perviy}>
                        <h1>Топ категории</h1>
                        <div className={classes.spisok}>
                            <p>Тексты и переводы</p>
                            <p>Разработка</p>
                            <p>Дизайн</p>
                            <p>Аудио, видео монтаж</p>
                            <p>Соцсети и реклама</p>
                            <p>Бизнес и жизнь</p>
                            <p>SEO и оптимизация</p>
                        </div>
                    </div>
                    <div className={classes.vtoroy}>
                        <h1>О Проекте</h1>
                        <div className={classes.spisok}>
                            <p>О Нас</p>
                            <p>Как Это Работает</p>
                            <p>Политика Приватности</p>
                            <p>Правила Пользования </p>
                            <p>Пресса о нас</p>
                        </div>
                    </div>
                    <div className={classes.tretiy}>
                        <h1>Поддержка</h1>
                        <div className={classes.spisok}>
                            <p>Контакты</p>
                            <p>Политика Безопасности</p>
                            <p>FAQ</p>
                        </div>
                    </div>
                    <div className={classes.chetvertiy}>
                        <h1>Follow</h1>
                        <div className={classes.spisok}>
                            <img src={Photo.faceb}></img>
                            <img src={Photo.bird}></img>
                            <img src={Photo.insta}></img>
                            <img src={Photo.inna}></img>
                        </div>
                    </div>
                </div>
                <p>Copyright @ 2021  |  WorkTap – Worktap.KZ. All Rights Reserved</p>
            </div>
        </footer>
        </>
    )
}