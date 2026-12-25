import classes  from "../Page1/P1_S1.module.scss"
import { Photo } from "../Photo"
export default function App(){
    return(
        <>
            <section className={classes.sect1}>
                <div className={classes.centrov}>
                    <div className={classes.levo}>
                     <h1>Покупайте фриланс-услуги в <span>два клика</span></h1>
                     <p>Ворк — единица работы продавца, которую можно купить как товар в магазине </p>
                     <form className={classes.Poisk}>
                        <input className={classes.pole} placeholder="Что нужно сделать?"/>
                        <button className={classes.nayti}>Найти</button>
                     </form>
                     <div className={classes.kategorii}>
                        <p>Выберите рубрику, чтобы начать</p>
                        <div className={classes.kub}>
                            <div className={classes.kartinka1}>
                                <p>Тексты и переводы </p>
                            </div>
                            <div className={classes.kartinka1}>
                                <p>Разработка</p>
                            </div>
                            <div className={classes.kartinka1}>
                                <p>Дизайн</p>
                            </div>
                            <div className={classes.kartinka1}>
                                <p>Аудио, видео монтаж </p>
                            </div>
                            <div className={classes.kartinka1}>
                                <p>SEO и оптимизация</p>
                            </div>
                            <div className={classes.kartinka1}>
                                <p>Бизнес и жизнь</p>
                            </div>
                            <div className={classes.kartinka1}>
                                <p>Соцсети и реклама</p>
                            </div>
                            <div className={classes.kartinka2}>
                                <p>Все категории</p>
                            </div>
                        </div>
                     </div>
                    </div>
                    <img src={Photo.MAN}></img>
                </div>
            </section>
        </>
    )
}