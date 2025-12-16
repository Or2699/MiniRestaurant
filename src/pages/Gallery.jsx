import{useState,useEffect,useContext} from 'react';
import ProductCard from '../components/ProductCard.jsx';
import '../design/Gallery.css';
import { serverContext } from '../App.jsx';
import Menu from '../components/Menu.jsx';

const Gallery = ()=>{
    const [products,setProducts]=useState([]);
    const[searchTerm,setSearchTerm]=useState('');

    const server=useContext(serverContext);

    useEffect(()=>{
            server.get('/products').then((res)=>{
            setProducts(res.data);
        })
    },[]); //יטען רק כשהעמוד נפתח 

    const filtredProducts= products.filter((product)=>{
        return product.name.toLowerCase().includes(searchTerm.toLowerCase());
    });

    return (
        <div className="gallery-page">
           <Menu/>
           <br /><br /><br /><br />
           <h1>OUR PRODUCTS:</h1>
           <div>
                <input 
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e)=>setSearchTerm(e.target.value)}
                style={{
                        padding: '10px 20px', //מרווח פנימי למעלה ולמטה והשני ימינה ושמאלה 
                        fontSize: '16px',
                        borderRadius: '25px',
                        border: '2px solid #007bff',
                        width: '300px',
                        outline: 'none'
                    }}
                > </input>
           </div>
           <div className="products-grid">
                {filtredProducts.map((product)=>{
                    console.log(product.image);
                    return <ProductCard product={product} key={product._id}/>
                })}
           </div>
        </div>
    )
}

export default Gallery;