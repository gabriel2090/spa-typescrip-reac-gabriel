import { style } from "../../styles/styles";
import logo from '../../assets/Presidente_Gustavo_Petro_Urrego.jpg'
const header = () => {
    return ( 
        <nav className={style.header.nav2}>"
            <img src={logo} alt="" className={style.header.logo}/>
            <div>
                <h1 className={style.header.h1}>"
                    cara del header
                </h1>
                <h2 className={style.header.h2}>"
                    descripcion del header
                </h2>
            </div>
        </nav>
     );
}
 
export default header;