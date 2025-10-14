import navbar from "../../component/NAV/NAVBAR";
import { style } from '../../Styles/Style';
import Header from "../../component/HEADER/HEADER";
import Section from "../../component/SECTION/Section";
import Footer from "../../component/FOOTER/footer";
const home = () => {
    return (
        <main className={style.home.main}>
            <nav>{navbar()}</nav>
            <header>{Header()}</header>
            <section>{Section()}</section>
            <footer>{Footer()}</footer>
        </main>
    );
}

export default home;