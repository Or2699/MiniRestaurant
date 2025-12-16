import { useContext } from 'react';
import { PlateContext, serverContext, AppContext } from '../App';
import '../design/MyPlate.css'; 

const MyPlate = () => {
    const { plate, setPlate } = useContext(PlateContext);
    const server = useContext(serverContext);
    const { user } = useContext(AppContext);

    const total = plate.reduce((acc, item) => acc + Number(item.price), 0);

    const handleOrder = async () => {
        if (!user) return alert("עליך להתחבר כדי להזמין");
        if (plate.length == 0) return alert("הצלחת ריקה");

        alert("ההזמנה בוצעה בהצלחה!");
        setPlate([]); // מנקה את הצלחת אחרי ההזמנה
    };

   const showHistory = async () => {
        if (!user)
            return alert("עליך להתחבר כדי לצפות בהיסטוריית ההזמנות");
        console.log(user);

        try {
            const res = await server.get(`/orders/${user._id}`);
            const order = res.data;

            if (!order  || order.orderItems.length == 0) {
                alert("אין נתונים שמורים בשרת עבור משתמש זה.");
                return;
            }

         const groupedMeals = {}; 
        const orderItems = order.orderItems;
        for (let i = 0; i < orderItems.length; i++) {
                const item = orderItems[i]; 
                
                // הופכים את ה-ISO string לתאריך קריא 
                const dateKey = new Date(item.date).toLocaleDateString(); 
                
                if (!groupedMeals[dateKey]) {
                    groupedMeals[dateKey] = {   // אם לא קיימת קבוצה, יוצרים אותה
                        items: [],
                        total: 0 
                    };
              }
                
                groupedMeals[dateKey].items.push(item);
                
                groupedMeals[dateKey].total += Number(item.price); 
        }

            let msg = `Order Record for ${user.name}:\n\n`;
            
            const dates = Object.keys(groupedMeals).sort(); // ממיין לפי תאריך
            
            dates.forEach((date) => {
                const meal = groupedMeals[date];
                const itemsNames = meal.items.map(p => p.name).join(', ');
                
                msg += `--- Meal (${date}) ---\n`;
                msg += "Items: " + itemsNames + "\n";
                msg += "Total Value: " + meal.total + " ₪\n";
                msg += "----------------\n";
            });

            alert(msg);

        } catch (error) {
            console.error("שגיאה בטעינת הנתונים:", error);
            alert("שגיאה בטעינת הנתונים (בדוק שהמשתמש קיים בשרת)");
        }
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