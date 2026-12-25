import { Photo } from "../Photo"
import classes  from "../Page3/P3_S3.module.scss"
export default function App() {
  return (
    <>
      <section className={classes.sect3}>
        <div className={classes.centrov}>
            <h1>Отзывы</h1>
            <div className={classes.taby}>
                <p><span>Положительные (65)</span></p>
                <p>Отрицательные(10)</p>
            </div>
            <div className={classes.spisok}>
                <div className={classes.kartochka}>
                    <div className={classes.blok}>
                        <div className={classes.chel}>
                            <img src={Photo.KRUG}></img>
                            <div className={classes.opisanie}>
                                <h1>Никита Евреев</h1>
                                <img src={Photo.central}></img>
                            </div>
                        </div>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tellus tincidunt eget eu, eget commodo condimentum non, fringilla fermentum. Morbi sed enim facilisis metus pretium leo, mauris. In egestas cursus orci dignissim in lectus nulla. </p>
                    </div>
                </div>
                <div className={classes.kartochka}>
                    <div className={classes.blok}>
                        <div className={classes.chel}>
                            <img src={Photo.KRUG}></img>
                            <div className={classes.opisanie}>
                                <h1>Никита Евреев</h1>
                                <img src={Photo.central}></img>
                            </div>
                        </div>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tellus tincidunt eget eu, eget commodo condimentum non, fringilla fermentum. Morbi sed enim facilisis metus pretium leo, mauris. In egestas cursus orci dignissim in lectus nulla. </p>
                    </div>
                </div>
                <div className={classes.kartochka}>
                    <div className={classes.blok}>
                        <div className={classes.chel}>
                            <img src={Photo.KRUG}></img>
                            <div className={classes.opisanie}>
                                <h1>Никита Евреев</h1>
                                <img src={Photo.central}></img>
                            </div>
                        </div>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tellus tincidunt eget eu, eget commodo condimentum non, fringilla fermentum. Morbi sed enim facilisis metus pretium leo, mauris. In egestas cursus orci dignissim in lectus nulla. </p>
                    </div>
                </div>
                <div className={classes.kartochka}>
                    <div className={classes.blok}>
                        <div className={classes.chel}>
                            <img src={Photo.KRUG}></img>
                            <div className={classes.opisanie}>
                                <h1>Никита Евреев</h1>
                                <img src={Photo.central}></img>
                            </div>
                        </div>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tellus tincidunt eget eu, eget commodo condimentum non, fringilla fermentum. Morbi sed enim facilisis metus pretium leo, mauris. In egestas cursus orci dignissim in lectus nulla. </p>
                    </div>
                </div>
                <div className={classes.kartochka}>
                    <div className={classes.blok}>
                        <div className={classes.chel}>
                            <img src={Photo.KRUG}></img>
                            <div className={classes.opisanie}>
                                <h1>Никита Евреев</h1>
                                <img src={Photo.central}></img>
                            </div>
                        </div>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tellus tincidunt eget eu, eget commodo condimentum non, fringilla fermentum. Morbi sed enim facilisis metus pretium leo, mauris. In egestas cursus orci dignissim in lectus nulla. </p>
                    </div>
                </div>
                <div className={classes.kartochka}>
                    <div className={classes.blok}>
                        <div className={classes.chel}>
                            <img src={Photo.KRUG}></img>
                            <div className={classes.opisanie}>
                                <h1>Никита Евреев</h1>
                                <img src={Photo.central}></img>
                            </div>
                        </div>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tellus tincidunt eget eu, eget commodo condimentum non, fringilla fermentum. Morbi sed enim facilisis metus pretium leo, mauris. In egestas cursus orci dignissim in lectus nulla. </p>
                    </div>
                </div>
            </div>
            <div className={classes.niz}>
                <button className={classes.eshche}>
                    Загрузить еще
                </button>
            </div>
        </div>
      </section>
    </>
  )
}