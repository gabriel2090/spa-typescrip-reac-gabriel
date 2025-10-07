import { style } from '../../styles/styles';

import logo from '../../assets/image 147.png'

const Navbar = () => {
    return (
        <nav className={style.navbar.nav}>
            <img src={logo} alt="logo" className={style.navbar.logo} />

            <div className={style.navbar.links}>
                <a href="/documentacion" className={style.navbar.linkItem}>Doc</a>
                <a href="/personajes" className={style.navbar.linkItem}>Personajes</a>
                <a href="/armas" className={style.navbar.linkItem}>Armas</a>
                <a href="/vehiculos" className={style.navbar.linkItem}>Vehículos</a>
                <a href="/login-register" className={style.navbar.linkItem}>Login/Register</a>
            </div>
        </nav>
    );
};

export default Navbar;