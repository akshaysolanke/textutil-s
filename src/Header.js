import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import "./Header.css"
import Alert from './pages/Components/Alert';

export default function Header(props) {

// for responsive navbar.
const [isMenuOpen, setIsMenuOpen] = useState(false);
const toggleMenu = () =>{
    setIsMenuOpen(!isMenuOpen);
}

// for button text change
const [btn, setBtn] = useState('Enable Dark Mode')
// for dark mode 
const [mode, setMode] = useState('light')

const toggleMode =()=>{
    if(mode === 'dark'){
        setMode('light')
        document.body.style.backgroundColor='white'
        document.body.style.color='black'
        setBtn('Enable Dark Mode')
        showAlert("light mode has been Enabled","success");
    }
    else{
        setMode('dark')
        document.body.style.backgroundColor='#032744'
        document.body.style.color='white'
        setBtn('Enable Light Mode')
        showAlert("dark mode has been Enabled","success");
    }
}

// Alert message 

const [alert, setAlert] = useState(null)

const showAlert =(message, type)=>{
    setAlert({
        msg : message,
        type:type

    })
    setTimeout(()=>{
        setAlert(null)
    },1000)
}

  return (
    <>
    <nav className={`navbar bg-${mode} text-${mode}`}>
        <div className={`navbar-logo fw-bold text-${mode === 'light'?'dark':'light'}`}>TextUtil's</div>
        {/* menubar */}
        <div className='menu' onClick={toggleMenu}>
            <div className='menu-icon'></div>
            <div className='menu-icon'></div>
            <div className='menu-icon'></div>
            {/* <IoMdMenu /> */}
        </div>
            <ul className={isMenuOpen ? `navbar-links active` : `navbar-links`}>
                <li>
                    <NavLink className={`text-${mode === 'light'?'dark':'light'}`} to={"/"} onClick={toggleMenu}>Home</NavLink>
                </li>
                <li>
                    <NavLink className={`text-${mode === 'light'?'dark':'light'}`} to={"/about"} onClick={toggleMenu}>About</NavLink>
                </li>
                <li>
                    <NavLink className={`text-${mode === 'light'?'dark':'light'}`} to={"/contact"} onClick={toggleMenu}>Contact</NavLink>
                </li>
                <li>
                    <NavLink className={`text-${mode === 'light'?'dark':'light'}`} to={"/services"} onClick={toggleMenu}>Services</NavLink>
                </li>
                <li>
                    <div className="form-check form-switch">
                        <input className="form-check-input" onClick={toggleMode} type="checkbox" id="flexSwitchCheckDefault"/>
                        <label className={`form-check-label text-${mode === 'light'?'dark':'light'}`}  htmlFor="flexSwitchCheckDefault">{btn}</label>
                    </div>
                </li>
            </ul>
    </nav>
    < Alert alert={alert}/>
    </>
  )
}
