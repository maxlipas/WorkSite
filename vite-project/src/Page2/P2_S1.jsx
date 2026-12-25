import classes  from "../Page2/P2_S1.module.scss"
export default function App(){
    return(
        <>
            <section className={classes.sect1}>
                <div className={classes.centrov}>
                    <h1>Ищите и находите подходящую работу среди <span>10,000+</span> проектов и покажите на что Вы способны!</h1>
                    <form className={classes.Poisk}>
                        <input className={classes.pole} placeholder="Какую работу ищете?"/>
                        <button className={classes.nayti}>Найти</button>
                    </form>
                    <div className={classes.kub}>
                        <div className={classes.ryad1}>
                            <div className={classes.kartinka1}>
                                <p>Тексты и переводы</p>
                            </div>
                            <div className={classes.kartinka1}>
                                <p>Разработка</p>
                            </div>
                            <div className={classes.kartinka1}>
                                <p>Дизайн</p>
                            </div>
                            <div className={classes.kartinka1}>
                                <p>Аудио, видео монтаж</p>
                            </div>
                        </div>
                        <div className={classes.ryad2}>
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
                    <p>Ниже все заказы по <span>дизайну</span></p>
                    <p1>˅</p1>
                </div>
            </section>
        </>
    )
}