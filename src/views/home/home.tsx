import navbar from "../../component/nav/navbar";
import { style } from '../../styles/styles';
import header from "../../component/header/header";
const home = () => {
    return (
        <main className={style.home.main}>
            <nav>{navbar()}</nav>
            <header>{header()}</header>
            <section>a</section>
            <section>a</section>
            <section>a</section>
            <section>a</section>
            <footer>f</footer>
        </main>
    );
}

export default home;