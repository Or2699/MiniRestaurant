import { useState, useEffect, useContext } from 'react';
import { serverContext, AppContext } from '../App';
import Menu from '../components/Menu';
// ייבוא רכיבי MUI
import { Card, CardContent, Typography, Container, Box, Divider, Paper ,Chip} from '@mui/material';

const OrderHistory = () => {
    const [groupedMeals, setGroupedMeals] = useState({});
    const [loading, setLoading] = useState(true); //שלא יטען לפני שהמידע הגיע מהשרת 
    const { user } = useContext(AppContext);
    const server = useContext(serverContext);

    const getHistory = async () => {
        if (!user) return;
        try {
            const res = await server.get(`/orders/${user._id}`);
            const order = res.data;

            if (order && order.orderItems && order.orderItems.length > 0) {
                const tempGrouped = {};
                order.orderItems.forEach((item) => {
                    const dateKey = new Date(item.date).toLocaleDateString();
                    if (!tempGrouped[dateKey]) { //אם ההזמנה לא קיימת בתאריך נוסיף אותה 
                        tempGrouped[dateKey] = {
                            items: [],
                            total: 0
                        };
                    }
                    tempGrouped[dateKey].items.push(item);
                    tempGrouped[dateKey].total += Number(item.price);
                });
                    
                setGroupedOrders(tempGrouped);
            }
        }
        catch (error) {
            console.error("שגיאה בטעינת הנתונים:", error);
        }
        finally {
            setLoading(false);
        }
    };
        

    useEffect(() => {
        getHistory();
    }, [user, server]);

    const setGroupedOrders = (data) => {
        setGroupedMeals(data);
    };


    return (
        /* דיב ראשי שעוטף הכל */
        <div style={{ width: '100%', minHeight: '100vh', backgroundColor: '#1a1a1a' }}>
            <div style={{ height: '160px', position: 'relative',marginRight:'500px' }}>
                <Menu />
            </div>
            <br/><br/>

            <div style={{ color: 'white', paddingBottom: '40px', display:'flex', flexDirection:'column'}}>
                <Container maxWidth="sm">
                    <Typography variant="h4" sx={{ color: 'orange', textAlign: 'center', my: 4 }}>My History</Typography>
                    {loading ? <Typography align="center">Loading...</Typography> : 
                    Object.keys(groupedMeals).length == 0 ? <Typography align="center">No orders</Typography> : 
                    
                    Object.keys(groupedMeals).map((date) => (
                        <Card key={date} sx={{ mb: 3, bgcolor: '#2a2a2a', color: 'white', borderRadius: '15px' }}>
                            <CardContent>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                                    <Typography color="orange">{date}</Typography>
                                    <Chip label="Done" color="success" size="small" variant="outlined" />
                                </Box>

                                {/* רשימת המנות */}
                                {groupedMeals[date].items.map((item, i) => (
                                    <Box key={i} sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography>🍴 {item.name}</Typography>
                                        <Typography>{item.price} ₪</Typography>
                                    </Box>
                                ))}

                                <Divider sx={{ my: 2, bgcolor: '#444' }} />
                                
                                {/* סה"כ */}
                                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <Typography>Total:</Typography>
                                    <Typography color="#4caf50" variant="h6">{groupedMeals[date].total} ₪</Typography>
                                </Box>
                            </CardContent>
                        </Card>
                    ))}
                </Container>
            </div>
        </div>
    );
    
}

export default OrderHistory;