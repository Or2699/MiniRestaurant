import { useState,createContext } from 'react'
import './App.css'
import {BrowserRouter,Routes,Route,Navigate} from 'react-router-dom'
import axios from 'axios'
import { Alert } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';

//יבוא הקומפוננטות 
import Login from './pages/Login'
import Register from './pages/Register'
import Gallery from './pages/Gallery'
import MyPlate from './pages/MyPlate'
import Menu from './components/Menu'
import ProductCard from './components/ProductCard'
import Admin from './pages/Admin.jsx';
import Profile from './pages/Profile.jsx'
import OrderHistory from './pages/OrderHistory.jsx'

export const AppContext=createContext();
export const serverContext=createContext();
export const PlateContext = createContext();

function App() {
  const[user,setUser]=useState(null);
  const[plate,setPlate]=useState([]);

  const [showAlert, setShowAlert] = useState(false); //במקום אלרט עשינו תבנית להוספת מוצר לצלחת וזה צריך להיעלם אחרי כמה שניות 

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
               //alert("added to : 🍽️");
               setShowAlert(true);
                setTimeout(() => {  // הגדרה שייעלם אחרי 2 שניות
                    setShowAlert(false); 
                }, 2000);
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
        {showAlert && ( //האפ תמיד ברקע ואחראי על הקונטקס של הצלחת ולכן נעביר את ההודעות מפה ורק אם צריך לעשות שואו זה יציג את האלרט 
                <Alert 
                    icon={<CheckIcon fontSize="inherit" />} 
                    severity="success"
                    sx={{
                        position: 'fixed', 
                        top: '20px',       // מרחק מהקצה העליון
                        right: '20px',     // מרחק מהצד הימני
                        zIndex: 9999,      // מעל התפריט ומעל הכל
                        minWidth: '250px',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                        borderRadius: '8px',
                        animation: 'fadeInRight 0.5s ease-in-out'
                   }}
                >
                   Added to plate! 🍽️
                </Alert>
            )}
          <div className="app-container">
            <Routes> 
                <Route path='/' element={<Login/>}/>
                <Route path='/register' element={<Register/>}/>
                <Route path='/gallery' element={<Gallery/>}/>
                <Route path='/myplate' element={<MyPlate/>}/>
                <Route path='/profile' element={<Profile />} />
                <Route path='/history' element={<OrderHistory />} />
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
