import {Link ,useNavigate} from 'react-router-dom';
import {useContext} from 'react';
import {AppContext} from '../App';

import '../design/Menu.css';

const Menu=()=>{
    const {user,setUser}=useContext(AppContext);
    const navigate=useNavigate();

    const handleLogout=()=>{ //למקרה שהמשתמש יוצא מהאתר 
        setUser(null);
        navigate('/');
    }

    return(
        <div className='menu-container'>
             <h3>Hello, {user?.name}</h3>
           <div className='logo'>Food App 🍽️ </div>
            <div className='nav-links'>
                <Link to='/'>Login</Link>
                <Link to="/gallery">Home</Link>
                <Link to="/myplate">My Plate</Link>
                <Link to="/profile">Profile</Link>
                {user?.isAdmin && <Link to="/admin" style={{color: 'tomato', fontWeight: 'bold'}}>Admin Panel</Link>}
                <button onClick={handleLogout} className="logout">Logout</button>
            </div>
        </div>
    )

}

export default Menu;