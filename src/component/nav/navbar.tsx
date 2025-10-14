import { style } from '../../Styles/Style';
import Boton from '../BOTON/BOTON';
import logo from '../../assets/image 147.png'

const Navbar = () => {
    return (
        <nav className={style.navbar.nav}>
            <a href="/"><img src={logo} alt="logo" className={style.navbar.logo} /></a>

            <div className={style.navbar.links}>
                <a href="/documentacion" className={style.navbar.linkItem}>Doc</a>
                <a href="/personajes" className={style.navbar.linkItem}>Personajes</a>
                <a href="/armas" className={style.navbar.linkItem}>Armas</a>
                <a href="/login-register" >
                    <Boton contenido="login" fondo={0}/>
                </a>
                <a href="/login-register" >
                    <Boton contenido="register" fondo={0}/>
                </a>
            </div>
        </nav>
    );
};

export default Navbar;