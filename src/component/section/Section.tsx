import logo from '../../assets/Petro-Joven-1.jpg'
import { style } from '../../styles/styles';
import texto from '../text_component/tex';
const quien_es = () => {
    return (
        <nav className={style.section.nav}>
            <div className={style.section.div}>
                <h1 className={style.section.h1} >quien es petro</h1>
                <h2 className={style.section.h2}>Gustavo Francisco Petro Urrego </h2>
                <p className={style.section.p}>{texto()}</p>
                <img src={logo} alt="logo" className={style.section.img} />
            </div>


        </nav>
    );
}

export default quien_es;