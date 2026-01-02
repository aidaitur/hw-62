interface Product {
    title: string;
    price: number;
    image: string;
}

interface Props {
    product: Product;
}

const ProductCard: React.FC<Props> = ({ product }) => {
    return (
        <div className="card h-100 shadow-sm">
            <img
                src={product.image}
                alt={product.title}
                className="card-img-top product-image"
            />

            <div className="card-body d-flex flex-column">
                <h5 className="card-title">{product.title}</h5>
                <p className="card-text fw-bold">{product.price} KGS</p>

                <button className="btn btn-primary mt-auto">
                    Add to cart
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
