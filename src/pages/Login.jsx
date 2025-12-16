import {useState,useContext} from 'react';
import{useNavigate} from 'react-router-dom';
import {AppContext,serverContext} from '../App';
import '../design/Login.css';

const Login = ()=>{
    const navigate=useNavigate();

    const server = useContext(serverContext);
    const{user,setUser}=useContext(AppContext);

    const[id,setId]=useState('');
    const[pass,setPass]=useState('');

    const handleSubmit= async()=>{
        try{
            const res=await server.get('/users/login',{
                params:{
                    id:String(id),
                    pass:String(pass)
                }
            });

            const isManager = res.data.user.name == "admin"; //האם זה האדמין?
        
            const fullUser = {
            ...res.data.user,
            _id: id,
            isAdmin: isManager
            };
          console.log(fullUser);
       
           setUser(fullUser);
           alert(`Welcome back ${res.data.user.name}`)
             if(isManager) 
                navigate('/admin');
           else 
               navigate('/gallery');

         

        }
        catch(err){
            alert('Login failed. Please check your details.');
            setId('');
            setPass('');
        }
    }

    return (
        <div>
            <div>
                <h2 style={{color:'white'}}>Login</h2>
                <p style={{color:'white'}}>Please enter your ID and password to log in.</p>
                <input 
                    type="text" 
                    placeholder="Enter User ID"
                    value={id}
                    onChange={(e) => setId(e.target.value)}
                />

                <input 
                    type="password" 
                    placeholder="Enter Password"
                    value={pass}
                    onChange={(e) => setPass(e.target.value)}
                />
                <div>
                    <button className="login-btn" onClick={handleSubmit}>Login</button>
                    <button className="register-btn" onClick={() => navigate('/register')}>Register</button>
                </div>
            </div>
        </div>
    )
}

export default Login;