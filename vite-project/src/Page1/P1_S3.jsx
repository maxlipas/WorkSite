import classes  from "../Page1/P1_S3.module.scss"
import { Photo } from "../Photo"
export default function App(){
    return(
        <>
            <section className={classes.sect3}>
                <div className={classes.centrov}>
                    <h1>Топ фрилансеров</h1>
                    <div className={classes.topka}>
                        <div className={classes.kartochka}>
                            <div className={classes.chel}>
                                <img src={Photo.first}></img>
                                <div className={classes.opisanie}>
                                    <p>Марина Королёва</p>
                                    <h1>Разработчик PHP  </h1>
                                    <p>Выполено проектов: 65</p>
                                    <img src={Photo.dababy}></img>
                                </div>
                            </div>
                            <button className={classes.napisat}>Написать</button>
                        </div>
                        <div className={classes.kartochka}>
                            <div className={classes.chel}>
                                <img src={Photo.second}></img>
                                <div className={classes.opisanie}>
                                    <p>Семён Сергеев</p>
                                    <h1>Копирайтер</h1>
                                    <p>Выполено проектов: 104</p>
                                    <img src={Photo.central}></img>
                                </div>
                            </div>
                            <button className={classes.napisat}>Написать</button>
                        </div>
                        <div className={classes.kartochka}>
                            <div className={classes.chel}>
                                <img src={Photo.third}></img>
                                <div className={classes.opisanie}>
                                    <p>Ангелина Сорокина</p>
                                    <h1>Дизайнер сайтов</h1>
                                    <p>Выполено проектов: 25</p>
                                    <img src={Photo.asap}></img>
                                </div>
                            </div>
                            <button className={classes.napisat}>Написать</button>
                        </div>
                        <div className={classes.kartochka}>
                            <div className={classes.chel}>
                                <img src={Photo.four}></img>
                                <div className={classes.opisanie}>
                                    <p>Никита Зайцев</p>
                                    <h1>Маркетолог</h1>
                                    <p>Выполено проектов: 144</p>
                                    <img src={Photo.central}></img>
                                </div>
                            </div>
                            <button className={classes.napisat}>Написать</button>
                        </div>
                        <div className={classes.kartochka}>
                            <div className={classes.chel}>
                                <img src={Photo.fith}></img>
                                <div className={classes.opisanie}>
                                    <p>Наталья Захарова</p>
                                    <h1>Motion дизайнер </h1>
                                    <p>Выполено проектов: 71</p>
                                    <img src={Photo.asap}></img>
                                </div>
                            </div>
                            <button className={classes.napisat}>Написать</button>
                        </div>
                        <div className={classes.kartochka2}>
                            <h1>Посмотреть всех ТОП фрилансеров</h1>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}