import { style } from "../../styles/styles";
import logo from '../../assets/Presidente_Gustavo_Petro_Urrego.jpg'
const header = () => {
    return (
        <nav className={style.header.nav2}>
            <img src={logo} alt="" className={style.header.logo} />

            <div className={style.header.div}>
                <h1 className={style.header.h1}>
                    pagina de petro
                </h1>
                <h2 className={style.header.h2}>
                    presidente de colombia
                </h2>
            </div>
        </nav>
    );
}

export default header;