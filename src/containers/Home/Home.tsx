import ProductCard from "../../components/ProductCard/ProductCard";

const products = [
    {
        id: 1,
        title: "Lipstick",
        price: 1200,
        image: "https://via.placeholder.com/200x150",
    },
    {
        id: 2,
        title: "Face Cream",
        price: 2500,
        image: "https://via.placeholder.com/200x150",
    },
    {
        id: 3,
        title: "Perfume",
        price: 4300,
        image: "https://via.placeholder.com/200x150",
    },
];

const Home = () => {
    return (
        <>
            <h1 className="mb-4 text-center">Our Cosmetics</h1>

            <div className="row">
                {products.map((product) => (
                    <div key={product.id} className="col-md-4 mb-4">
                        <ProductCard product={product} />
                    </div>
                ))}
            </div>
        </>
    );
};

export default Home;
