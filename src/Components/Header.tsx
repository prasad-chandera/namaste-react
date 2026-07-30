import React, { useState , useContext} from "react"
import { Link, NavLink } from "react-router";
import { useOnlineStatus } from "../utils/useOnlineStatus";
import logoUrl from '../assets/images/logo.png'
import {UserContext} from "../utils/UserContext";
import { useSelector } from "react-redux";

const Header = () => {
    const [logBtn,setLogBtn] = useState('Log in')
    const {onlineStatus} = useOnlineStatus()
    const userContext = useContext(UserContext)
    const user = userContext?.user ?? 'Guest'
    const login = userContext?.login
   
    const navLinkClass = ({ isActive }: { isActive: boolean }) =>
        isActive ? 'text-red-400 font-semibold' : 'hover:text-red-400 active:text-red-400';

    return (
        <div className='flex justify-between items-center  bg-pink-100 shadow-lg p-2 sticky top-0 left-0 z-2 ' >
            <Link to='/' >
                <img 
                    className='w-20 h-20 object-contain'
                    src={logoUrl}
                    alt='Food app logo'
                />
            </Link>
            
            <div>
                <ul className="mx-4 flex justify-between items-center" >
                    <li className="px-4">
                        <NavLink to='/' className={navLinkClass} end>Home</NavLink>
                    </li>
                    <li className="px-4">
                        <NavLink to="/about" className={navLinkClass}>About us</NavLink>
                    </li>
                    <li className="px-4">
                        <NavLink to='/contact' className={navLinkClass}>Contact Us</NavLink>
                    </li>
                    <li className="px-4">
                        <NavLink to='/grocery' className={navLinkClass}>Grocery</NavLink>
                    </li>
                    <li className="px-4">Cart</li>

                    <button className="px-4" onClick={() => setLogBtn(logBtn === 'Log in' ? 'Log out' : 'Log in')}>{logBtn}</button>
                    <li onClick={() => login?.('Prasad')}>{user}</li>
                </ul>
            </div>
            
        </div>
        
    )
}

export default Header