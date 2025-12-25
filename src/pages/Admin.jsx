import {useState,useEffect,useContext} from 'react';
import { serverContext } from '../App.jsx';
import Menu from '../components/Menu.jsx';
import '../design/Admin.css';

const Admin =()=>{
    const [products,setProducts]=useState([]);
    const[orders,setOrders]=useState([]); 
    const [showAddModal, setShowAddModal] = useState(false); //האם להציג את המודל של הוספת מוצר-אדמין?
    const [sortBy, setSortBy] = useState('none'); //לפי מה למיין
    const [newProduct, setNewProduct] = useState({
        name: '',
        price: '',
        image: '',
        description: '',
        category: ''
    });
    const server=useContext(serverContext);

    //נצטרך את זה כפונקציה כי הוא ירצה לראות גם אחרי הוספה ומחיקה של מוצר
    const loadProducts=()=>{
        server.get('/products').then((res)=>{
            setProducts(res.data);
        })
    }

    //לטעון את ההזמנות שוכל למיין אחר כך
    const loadOrders = () => {
            server.get('/orders').then((res) => {
                setOrders(res.data);
            }).catch(err => {
                console.log('no orders yet');
                setOrders([]);
            });
    };


    useEffect(()=>{
        loadProducts();
        loadOrders();
    },[]); //כשהאתר נטען לראשונה 

    //מחיקת מוצר 
    const deleteProduct=(id,name)=>{
        if(window.confirm(`Are you sure you want to delete the product: ${name}?`)){
            server.delete(`/products/${id}`).then((res)=>{
                alert(`Product: ${name} deleted successfully.`);
                loadProducts(); 
            }).catch((err)=>{
                console.error('Error deleting product:', err.message);
            });
        }
    }

    //הוספת מוצר חדש
    const addProduct = () => {
        if(!newProduct.name || !newProduct.price || !newProduct.category || !newProduct.image) {
            alert('Please fill all required fields');
            return;
        }

        server.post('/products', newProduct).then(() => {
            alert('Product added successfully');
            setShowAddModal(false); //לא להציגאת המודל הוספה עד שננקה הכל 
            setNewProduct({ name: '', price: '', image:'', description: '', category: '' }); //נקה את השדות למוצר הבא 
            loadProducts();
        }).catch((err) => {
            alert('Error: ' + err.message);
        });
    }

    //חישוב כמה פעמים מוצר נקנה- למיון
    const getProductPurchases =(productId)=>{
        let count = 0;
        for(let i = 0; i < orders.length; i++) {
            for(let j = 0; j < orders[i].orderItems.length; j++) {
                if(orders[i].orderItems[j].productId === productId) {
                    count++;
                }
            }
        }
        return count;
    }

    //מיון לפי מחיר-מיון בועות
     const sortByPrice = (arr) => {
        let sorted = [...arr];
        for(let i = 0; i < sorted.length; i++) {
            for(let j = 0; j < sorted.length - 1 - i; j++) { //-i כי כל פעם האיבר האחרון כבר במקומו
                if(sorted[j].price < sorted[j + 1].price) {
                    let temp = sorted[j];
                    sorted[j] = sorted[j + 1];
                    sorted[j + 1] = temp;
                }
            }
        }
        return sorted;
    }

    //מיון לפי פופולריות-מיון בועות-הזמנות מי הזמין יותר מוצרים
    const sortByOrders = (arr) => {
        let sorted = [...arr];
        for(let i = 0; i < sorted.length; i++) {
            for(let j = 0; j < sorted.length - 1 - i; j++) {
                let purchasesJ = getProductPurchases(sorted[j]._id);
                let purchasesJ1 = getProductPurchases(sorted[j + 1]._id);
                if(purchasesJ < purchasesJ1) {
                    let temp = sorted[j];
                    sorted[j] = sorted[j + 1];
                    sorted[j + 1] = temp;
                }
            }
        }
        return sorted;
    }

    // מיון לפי קטגוריה - מיון בועות
    const sortByCategory = (arr)=>{
        let sorted = [...arr];
        for(let i=0 ;i<sorted.length ; i++){
            for(let j=0; j<sorted.length - 1 ; j++){ //מיון לפי סדר האותיות
                if(sorted[j].category > sorted[j + 1].category){
                    let temp = sorted[j];
                    sorted[j] = sorted[j + 1];
                    sorted[j + 1] = temp;
                }
            }
        }
        return sorted;
    }

    // בחירת המיון
    let displayProducts = products;
    if(sortBy == 'price') {
        displayProducts = sortByPrice(products);
    } else if(sortBy == 'orders') {
        displayProducts = sortByOrders(products);
    } else if(sortBy == 'category') { 
        displayProducts = sortByCategory(products);
    }



    return (
    <div className="admin-page">
        <Menu />
        <br/> <br/> <br/> <br/>
        <h1>Admin Panel</h1>
        <div className="admin-actions">
            <button onClick={() => setShowAddModal(true)}>Add Product</button>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
                <option value="none">No Sort</option>
                <option value="price">Sort by Price</option>
                <option value="orders">Sort by Orders</option>
                <option value="category">Sort by Category</option>
            </select>
        </div>

        <table>
            <thead>
                <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Orders</th>
                <th></th> //for delete button
                </tr>
            </thead>

            <tbody>
                {displayProducts.map(p => (
                <tr key={p._id}>
                    <td><img src={p.image} alt={p.name} /></td>
                    <td>{p.name}</td>
                    <td>{p.category}</td>
                    <td>{p.price}₪</td>
                    <td>{getProductPurchases(p._id)}</td>
                    <td>
                    <button onClick={() => deleteProduct(p._id, p.name)}> Delete</button>
                    </td>
                </tr>
                ))}
            </tbody>
        </table>

        <p>Total products: {products.length}</p>

        {showAddModal && (
        <div className="modal">
            <div className="modal-box">  דיב להוספת מוצר // 
                <h2>Add Product</h2>

                <input
                    placeholder="Name"
                    value={newProduct.name}
                    onChange={e => setNewProduct({ ...newProduct, name: e.target.value })}
                />

                <input
                    type="number"
                    placeholder="Price"
                    value={newProduct.price}
                    onChange={e => setNewProduct({ ...newProduct, price: e.target.value })}
                />

                <input
                    placeholder="Image URL"
                    value={newProduct.image}
                    onChange={e => setNewProduct({ ...newProduct, image: e.target.value })}
                />

                <select
                    value={newProduct.category}
                    onChange={e => setNewProduct({ ...newProduct, category: e.target.value })}
                >
                    <option value="">Category</option>
                    <option>Main Course</option>
                    <option>Appetizers</option>
                    <option>Sides</option>
                    <option>Desserts</option>
                    <option>Drinks</option>
                    <option>Salads</option>
                </select>

                <textarea
                    placeholder="Description"
                    value={newProduct.description}
                    onChange={e =>
                    setNewProduct({ ...newProduct, description: e.target.value })
                    }
                />

                <div className="modal-actions">
                    <button onClick={addProduct}>Save</button>
                    <button onClick={() => setShowAddModal(false)}>Cancel</button>
                </div>
            </div>
        </div>
        )}
    </div>
  );


}



export default Admin;