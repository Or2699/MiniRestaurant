import { useState,createContext } from 'react'
import './App.css'
import {BrowserRouter,Routes,Route,Navigate} from 'react-router-dom'
import axios from 'axios'

//יבוא הקומפוננטות 
import Login from './pages/Login'
import Register from './pages/Register'
import Gallery from './pages/Gallery'
import MyPlate from './pages/MyPlate'
import Menu from './components/Menu'
import ProductCard from './components/ProductCard'
import Admin from './pages/Admin.jsx';

export const AppContext=createContext();
export const serverContext=createContext();
export const PlateContext = createContext();

function App() {
  const[user,setUser]=useState(null);
  const[plate,setPlate]=useState([]);

  const addToPlate=async (product)=>{
      if (!user) {
          alert("יש להתחבר כדי להוסיף לצלחת!");
          return;
      }

      try {
          console.log(user._id, product._id);
          const res = await server.post('/orders/add-to-plate', {
              customerId: user._id, 
              productId: product._id
          });

          if (res.data) {
               setPlate([...plate,product]); 
               alert("added to : 🍽️");
          }

      } catch (error) {
          console.log("Error adding to plate:", error);
          alert("שגיאה בהוספה לצלחת");
      }
      //setPlate([...plate,product]);
      // alert("added to : 🍽️");
  }

  const server=axios.create({baseURL:"http://localhost:3000"}) //שרת שנוכל לגשת אליו מכל מקום 

  return (
    <serverContext.Provider value={server}>
       <AppContext.Provider value={{user,setUser,plate,setPlate}}>
        <PlateContext.Provider value={{ plate, setPlate, addToPlate }}>
        <BrowserRouter>
        {/* <Menu/> */}
          <div className="app-container">
            <Routes> 
                <Route path='/' element={<Login/>}/>
                <Route path='/register' element={<Register/>}/>
                <Route path='/gallery' element={<Gallery/>}/>
                <Route path='/myplate' element={<MyPlate/>}/>
                <Route 
                    path='/admin' 
                    element={
                      // התנאי: האם קיים יוזר? וגם האם יש לו הרשאת אדמין?
                      user && user.isAdmin ? <Admin/> : <Navigate to="/" />
                    }
                />
            </Routes>
        </div>
        </BrowserRouter>
        </PlateContext.Provider>
      </AppContext.Provider>
    </serverContext.Provider>
  )
}
   
  

export default App
