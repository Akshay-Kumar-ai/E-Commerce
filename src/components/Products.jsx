import { useSelector } from "react-redux";
import ProductCard from "./ProductCard";

const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const Products = () => {
  const { allItems, categoryItems, selectedCategory } = useSelector(
    (state) => state.products
  );

  if (!allItems || allItems.length === 0) {
    return <p className="text-center w-full mt-10">Loading...</p>;
  }

  // 🔹 Filter products based on selectedCategory
  let productsToDisplay = [];
  if (selectedCategory === "all") {
    productsToDisplay = allItems;
  } else if (categoryItems[selectedCategory]) {
    productsToDisplay = categoryItems[selectedCategory];
  }

  const randomizedProducts = shuffleArray(productsToDisplay);

  return (
    <div className="mt-5 flex flex-wrap">
      {randomizedProducts.length > 0 ? (
        randomizedProducts.map((product) => (
          <ProductCard key={product._id} detail={product} />
        ))
      ) : (
        <p className="text-center w-full mt-10 text-gray-500">
          No products found.
        </p>
      )}
    </div>
  );
};

export default Products;
