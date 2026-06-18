import cavendish from "../../assets/products/cavendish.jpg";
import organic from "../../assets/products/organic.jpg";
import premium from "../../assets/products/premium.jpg";
import bulkBox from "../../assets/products/bulk-box.jpg";

function Products() {
  const products = [
    { name: "Cavendish Bananas", price: "₹49 / dozen", image: cavendish },
    { name: "Organic Bananas", price: "₹59 / dozen", image: organic },
    { name: "Premium Bananas", price: "₹69 / dozen", image: premium },
    { name: "Bulk Order Box", price: "₹499 / box", image: bulkBox },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-14">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Our Bestsellers</h2>
        <button className="text-green-700 font-semibold">
          View All Products →
        </button>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        {products.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md p-5 hover:shadow-xl transition"
          >
            <div className="h-44 bg-green-50 rounded-xl flex items-center justify-center">
              <img
                src={item.image}
                alt={item.name}
                className="h-36 object-contain"
              />
            </div>

            <h3 className="mt-4 font-bold text-lg">{item.name}</h3>
            <p className="text-green-700 font-bold text-xl mt-2">
              {item.price}
            </p>

            <button className="mt-4 w-full bg-green-600 text-white py-2 rounded-full hover:bg-green-700">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;