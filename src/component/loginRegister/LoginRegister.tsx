import React, { useState  } from 'react';
import Navbar from '../NAV/NAVBAR';
import Footer from "../FOOTER/footer";
import { style } from '../../Styles/Style';
import axios2  from 'axios';

import  type { LoginFormData , RegisterFormData } from '../../type/interfaces';
import type { formType , Registertemplate , Logintemplate } from '../../type/types';

const inicialRegisterData: Registertemplate = {
    nombre: '',
    apellido: '',
    edad: 0,
    email: '',
    password: '',
}
const inicialLoginData: Logintemplate = {
    email: '',
    password: '',
}
// componente principal
const LoginRegister: React.FC = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [ registerFormData, setRegisterFormData] = useState<RegisterFormData>(inicialRegisterData);
    // estado para el formulario de login
const [ loginFormData, setLoginFormData] = useState<LoginFormData>(inicialLoginData);
   // const handlesubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.stopPropagation();
        event.preventDefault();
        if (isLogin) {
            // manejar login
            console.log('login data:', FormData);
        } else {
            // manejar register
            console.log('register data:', FormData);
        }
 //   }
// manejar cambios en los inputs
const handleChange = (event: React.ChangeEvent<HTMLInputElement>, tipo: formType) => {
    const { name , value } = event.target;
    if (tipo === 'login') {
        setLoginFormData(prevData => ({
            ...prevData,
            [name]: value
        }));
    } else {
        setRegisterFormData(prevData => ({
            ...prevData,
            [name]: value
        }));
    }
}
// alternar entre login y register
    const toggleForm = (tipo: formType) => {
        setIsLogin(!isLogin);

        tipo === 'login'  ? setLoginFormData(inicialLoginData) : setRegisterFormData(inicialRegisterData);
    }
    return (
        <>
            <Navbar />
            <main className={style.loginRegister.main}>
                <h1 className={style.loginRegister.h1}>login and register</h1>
                <p className={style.loginRegister.p}>esta  es una vista para la funcionalidad de login y register </p>
                <section className={style.loginRegister.section}>
                    {
                        isLogin ? (// login form
                            <form id="login-form"  className={style.loginRegister.form}>
                                <label htmlFor="email" className='block text-sm font-medium text-gray-700'>Email</label>
                                <input type="email" id="email" name="email"  onChange={(e) => handleChange(e, 'login')} required className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2' />

                                <label htmlFor="password" className='block text-sm font-medium text-gray-700'>clave</label>
                                <input type="password" id="password" name="password"  onChange={(e) => handleChange(e, 'login')} required className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2' />

                                <button type="submit" className='mt-4 bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors duration-300'>Login</button>

                                <div>
                                    <p className='mt-4 text-sm'>No tienes una cuenta? </p>
                                    <button type="button" onClick={() => toggleForm('register')} className='text-blue-500 hover:underline'>Registrarse</button>
                                </div>
                            </form>
                        ) : (// register form
                            <form id="register-form"  className={style.loginRegister.form}>
                                <label htmlFor="nombre" className='block text-sm font-medium text-gray-700'>Nombre</label>
                                <input type="text" id="nombre" name="nombre"  onChange={(e) => handleChange(e, 'register')} required className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2' />

                                <label htmlFor="apellido" className='block text-sm font-medium text-gray-700'>Apellido</label>
                                <input type="text" id="apellido" name="apellido" onChange={(e) => handleChange(e, 'register')} required className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2' />

                                <label htmlFor="edad" className='block text-sm font-medium text-gray-700'>Edad</label>
                                <input type="number" id="edad" name="edad"  onChange={(e) => handleChange(e, 'register')} required className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2' />

                                <label htmlFor="email" className='block text-sm font-medium text-gray-700'>Email</label>
                                <input type="email" id="email" name="email"  onChange={(e) => handleChange(e, 'register')} required className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2' />

                                <label htmlFor="password" className='block text-sm font-medium text-gray-700'>clave</label>
                                <input type="password" id="password" name="password"  onChange={(e) => handleChange(e, 'register')} required className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2' />
                                <label htmlFor="confirpassword" className='block text-sm font-medium text-gray-700'>confirmar clave</label>
                                <input type="password" name='confirpassword' id='confirpassword' required className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2' />

                                <button type="submit" className='mt-4 bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors duration-300'>Register</button>
                                <div>
                                    <p className='mt-4 text-sm'>Ya tienes una cuenta? <button type="button" onClick={() => toggleForm('login')} className='text-blue-500 hover:underline'>Login</button></p>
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