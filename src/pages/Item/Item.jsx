import { ProductCard } from "../../components/ProductCard";
import { getProduct } from "../../services/api";

import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const Item = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);

    useEffect(() => {
        const getData = async () => {
            try {
                const data = await getProduct(id);
                if (data) {
                    console.log(data);
                    setProduct(data);
                }
            } catch (e) {
                console.error(e.message);
            }
        }

        getData();
    }, [id]);

    return <ProductCard item={product} />;
}

export { Item };