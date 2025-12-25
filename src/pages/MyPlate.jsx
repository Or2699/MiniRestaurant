import { useContext } from 'react';
import { PlateContext, serverContext, AppContext } from '../App';
import '../design/MyPlate.css'; 
import { useNavigate } from 'react-router-dom';

const MyPlate = () => {
    const { plate, setPlate } = useContext(PlateContext);
    const server = useContext(serverContext);
    const { user } = useContext(AppContext);

    const total = plate.reduce((acc, item) => acc + Number(item.price), 0);
    const navigate = useNavigate();

    const handleOrder = async () => {
        if (!user) return alert("עליך להתחבר כדי להזמין");
        if (plate.length == 0) return alert("הצלחת ריקה");

        alert("ההזמנה בוצעה בהצלחה!");
        setPlate([]); // מנקה את הצלחת אחרי ההזמנה
    };

   const showHistory = async () => {
        if (!user) return alert("you need to sign in to watch history");
        navigate('/history'); // עוברים לעמוד ההיסטוריה
    };


    return (
        <div>
            <h1 style={{color:'orange'}}>My Meal</h1>

            <div className="big-plate">
                {plate.length == 0 ? (<h3>Empty Plate</h3> ) :
                 (
                    <div className='meal'>
                        {plate.map((item, index) => (
                            <div className="plate-item" key={index}>
                                <img src={item.image} alt={item.title} />
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="checkout-area">
                <h2 style={{color:'orange'}}>total: {total} ₪</h2>
                <button className="order-btn" onClick={handleOrder}>בצע הזמנה ✔️</button>
                <br/>
                <button className="order-btn" onClick={showHistory}>הצג היסטוריית הזמנות 📜</button>
            </div>
        </div>
    );
}

export default MyPlate;