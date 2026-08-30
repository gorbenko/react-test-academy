import { Link } from "react-router-dom";
import styles from "./ProductCard.module.css";
import { useDispatch } from 'react-redux';
// import { addToCart } from '../../features/cart/cartSlice';

const ProductCard = ({ item }) => {
    const dispatch = useDispatch();

    if (!item) return;

    const handleAddToCart = (e, id) => {
        e.preventDefault();
        // dispatch(addToCart(id));
    };

    return <li className={styles.productCard} key={item.id}>
        <Link className={styles.productCardLink} to={`/item/${item.id}`}>
            <img src={item.colors[0].images[0]} className={styles.productCardImage} />
            <div className={styles.productCardDescription}>
                <strong className={styles.productCardName}>{item.name}</strong>
                <em>{item.brand}</em>
                <em>{item.colors[0].price}</em>
                <button onClick={(e) => handleAddToCart(e, item.id)}>Добавить в корзину</button>
            </div>
        </Link>
    </li>
}

export { ProductCard };