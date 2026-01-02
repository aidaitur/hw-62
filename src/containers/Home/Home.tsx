import ProductCard from "../../components/ProductCard/ProductCard";

const products = [
    {
        id: 1,
        title: "Lipstick",
        price: 1200,
        image: "https://i.pinimg.com/736x/8e/9f/3d/8e9f3da61ac7553f5978a1d5721ea707.jpg",
    },
    {
        id: 2,
        title: "Face Cream",
        price: 2500,
        image: "https://i.pinimg.com/1200x/b0/f9/22/b0f922503dd042b661b0ae7eb8c6b67d.jpg",
    },
    {
        id: 3,
        title: "Perfume",
        price: 4300,
        image: "https://i.pinimg.com/736x/86/86/39/86863991025e6298a04cc94af25d581c.jpg",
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
