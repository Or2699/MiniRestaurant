import React from 'react';
import '../design/ProductCard.css';
import { useContext } from 'react';
import { PlateContext } from '../App.jsx';

const ProductCard = ({product})=>{
    const { addToPlate } = useContext(PlateContext);

    return (
        <div className="product-card">
            <img src={product.image} className="product-image" alt={product.name || 'תמונה לא נטענה'}/>
            <div className="product-details">
                <h3 style={{color:'white'}}>Category: {product.category}</h3>
                <p style={{color:'white'}} className="description">{product.description}</p>
                <span style={{color:'white'}} className="price">{product.price} ₪</span>
                <button 
                    onClick={() => addToPlate(product)}
                    style={{ background: 'tomato', color: 'white', border: 'none', padding: '5px', marginTop: '10px', cursor: 'pointer', borderRadius: '5px' }}>הוסף לצלחת +</button>
            </div>
        </div>
    )
}

export default ProductCard;