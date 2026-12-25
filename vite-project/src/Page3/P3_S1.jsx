import { Photo } from "../Photo"
import classes  from "../Page3/P3_S1.module.scss"
export default function App() {
  return (
    <>
      <section className={classes.sect1}>
        <div className={classes.bok}>
          <span>Быстрый поиск ворков</span>
          <span className={classes.strelka}>&gt;</span>
        </div>
        <div className={classes.centrov}>
          <div className={classes.opisanie}>
            <p>Дизайнер</p>
            <h1><span>Ернар</span> Ибрагимов</h1>
            <p className={classes.abzac}>
              Работаю дизайнером с 1999 года.
              Был опыт в газетах, журналах, типографиях, рекламных агентствах, издательских домах...
              Порядка 8 лет занимаюсь логотипами и фирменными стилями.
            </p>
            <div className={classes.navyki}>
              <span>Figma</span>
              <span>Adobe photoshop</span>
              <span>Adobe illustrator</span>
              <span>Corel draw</span>
              <span>Adobe After Effects</span>
              <span>HTML/CSS</span>
            </div>
            <button type="button" className={classes.knopka}>
              Показать подробную информацию
              <span className={classes.strelochka}>∨</span>
            </button>
          </div>
          <div className={classes.kartinka}>
            <img src={Photo.guy} alt="Ернар Ибрагимов" className={classes.foto} />
          </div>
        </div>
      </section>
    </>
  )
}