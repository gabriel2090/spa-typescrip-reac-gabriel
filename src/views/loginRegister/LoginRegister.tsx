import { useState , useEffect } from 'react';
import Navbar from '../../component/NAV/NAVBAR';
import Footer from "../../component/FOOTER/footer";
import { style } from '../../Styles/Style';
const LoginRegister = () => {
    const [isLogin, setIsLogin] = useState(true);

    const toggleForm = () => {
        setIsLogin(!isLogin);
    }
    return (
        <>
            <Navbar />
            <main className={style.loginRegister.main}>
                <h1 className={style.loginRegister.h1}>login and register</h1>
                <p className={style.loginRegister.p}>esta  es una vista para la funcionalidad de login y register </p>
                <section className={style.loginRegister.section}>
                    {
                        isLogin ? (
                            <form className={style.loginRegister.form}>
                                <label htmlFor="email" className='block text-sm font-medium text-gray-700'>Email</label>
                                <input type="email" id="email"  required className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2' />
                                <label htmlFor="password" className='block text-sm font-medium text-gray-700'>Password</label>
                                <input type="password" id="password" required className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2' />
                                <button type="submit" className='mt-4 bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors duration-300'>Login</button>
                                <div>
                                    <p className='mt-4 text-sm'>No tienes una cuenta? </p>
                                    <button type="button" onClick={toggleForm} className='text-blue-500 hover:underline'>Register</button>
                                </div>
                            </form>
                        ) : (
                            <form>
                                <label htmlFor="username" className='block text-sm font-medium text-gray-700'>Username</label>
                                <input type="text" id="username" required className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2' />
                                <label htmlFor="email" className='block text-sm font-medium text-gray-700'>Email</label>
                                <input type="email" id="email" required className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2' />
                                <label htmlFor="password" className='block text-sm font-medium text-gray-700'>Password</label>
                                <input type="password" id="password" required className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2' />
                                <button type="submit" className='mt-4 bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors duration-300'>Register</button>
                                <div>
                                    <p className='mt-4 text-sm'>Ya tienes una cuenta? <button type="button" onClick={toggleForm} className='text-blue-500 hover:underline'>Login</button></p>
                                </div>
                            </form>
                        )
                    }
                </section>
            </main>
            <Footer />
        </>
    );
}

export default LoginRegister;