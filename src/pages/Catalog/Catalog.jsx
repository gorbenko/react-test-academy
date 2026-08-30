import { getProducts } from "../../services/api";
import { useEffect, useState } from "react";
import { ProductCard } from "../../components/ProductCard";

import styles from "./Catalog.module.css";

const Catalog = () => {
    const [products, setProducts] = useState([]);

    const renderProducts = () => (
        products.map(product => (
            <ProductCard key={product.id} item={product} />
        ))
    )

    useEffect(() => {
        const getData = async () => {
            try {
                const data = await getProducts();
                if (data) {
                    setProducts(data);
                }
            } catch (e) {
                console.error(e.message);
            }
        }

        getData();
    }, []);

    return <>
        <h1>Каталог</h1>
        { products ? <ul className={styles.productList}>{renderProducts()}</ul> : 'Нет товаров в продаже' }
    </>;
}

export { Catalog };