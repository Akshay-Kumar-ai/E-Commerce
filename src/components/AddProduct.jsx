import axios from "axios";
import { useState } from "react";
import { Base_Url } from "../constants";
import ProductCard from "./ProductCard";
const AddProduct = () => {
  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    description: "",
    category: "",
    image: "",
  });

  const [variants, setVariants] = useState([
    { size: "", price: "", oldPrice: "", stock: 0 },
  ]);

  const handleFormChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleVariantChange = (index, field, value) => {
    const newVariants = [...variants];
    newVariants[index][field] = value;
    setVariants(newVariants);
  };

  const addVariant = () => {
    setVariants([...variants, { size: "", price: "", oldPrice: "", stock: 0 }]);
  };

  const removeVariant = (index) => {
    setVariants(variants.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // convert variants array to map-like object
    const variantsMap = {};
    variants.forEach((v) => {
      if (v.size) {
        variantsMap[v.size] = {
          price: Number(v.price),
          old_price: Number(v.oldPrice),
          stock: Number(v.stock),
        };
      }
    });

    const productToSubmit = {
      name: formData.name,
      brand: formData.brand,
      description: formData.description,
      category: formData.category,
      photoUrl: formData.image,
      rating: 4.5,
      variants: variantsMap,
    };

    try {
      const res = await axios.post(`${Base_Url}/addproducts`, productToSubmit);
      alert("✅ Product added successfully!");
      console.log(res.data);
    } catch (err) {
      console.error(
        "❌ Error adding product:",
        err.response?.data || err.message
      );
    }
  };
  // Prepare the preview object for ProductCard
  const previewData = {
    photoUrl: formData.image,
    brand: formData.brand || "Brand Name",
    name: formData.name || "Product Name",
    rating: formData.rating || 0,
    new_price: variants[0]?.price || 0,
    old_price: variants[0]?.oldPrice || 1,
  };

  return (
    <div className="p-6 bg-pink-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-4 text-red-500">Add Product</h1>

      <div className="flex gap-8">
        {/* Seller Input Form */}
        <div className="w-2/3 bg-white shadow-lg rounded-xl p-6 border-2 border-pink-200">
          <h2 className="text-lg font-semibold mb-4 text-pink-600">
            Enter Product Details
          </h2>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Product Name"
              className="w-full border border-pink-300 focus:ring-2 focus:ring-pink-400 p-2 rounded-md"
              value={formData.name}
              onChange={(e) => handleFormChange("name", e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Brand"
              className="w-full border border-pink-300 focus:ring-2 focus:ring-pink-400 p-2 rounded-md"
              value={formData.brand}
              onChange={(e) => handleFormChange("brand", e.target.value)}
              required
            />
            <textarea
              placeholder="Description"
              className="w-full border border-pink-300 focus:ring-2 focus:ring-pink-400 p-2 rounded-md"
              rows={3}
              value={formData.description}
              onChange={(e) => handleFormChange("description", e.target.value)}
              required
            />
            <select
              className="w-full border border-pink-300 focus:ring-2 focus:ring-pink-400 p-2 rounded-md"
              value={formData.category}
              onChange={(e) => handleFormChange("category", e.target.value)}
              required
            >
              <option value="">Select Category</option>
              <option value="Men">Men</option>
              <option value="Women">Women</option>
              <option value="Kids">Kids</option>
            </select>
            <input
              type="url"
              placeholder="Photo URL"
              className="w-full border border-pink-300 focus:ring-2 focus:ring-pink-400 p-2 rounded-md"
              value={formData.image}
              onChange={(e) => handleFormChange("image", e.target.value)}
              required
            />

            {/* Dynamic Variants Section */}
            <div className="border border-pink-200 p-4 rounded-md bg-pink-50">
              <h3 className="text-pink-600 font-semibold mb-2">Variants</h3>

              {variants.map((variant, index) => (
                <div className="flex gap-2 mb-2" key={index}>
                  <select
                    className="w-1/4 border border-pink-300 p-2 rounded-md focus:ring-2 focus:ring-pink-400"
                    value={variant.size}
                    onChange={(e) =>
                      handleVariantChange(index, "size", e.target.value)
                    }
                    required
                  >
                    <option value="">Select Size</option>
                    <option value="XS">XS</option>
                    <option value="S">S</option>
                    <option value="M">M</option>
                    <option value="L">L</option>
                    <option value="XL">XL</option>
                    <option value="XXL">XXL</option>
                  </select>
                  <input
                    type="number"
                    placeholder="Selling Price"
                    className="w-1/4 border border-pink-300 p-2 rounded-md"
                    value={variant.price}
                    onChange={(e) =>
                      handleVariantChange(index, "price", e.target.value)
                    }
                    required
                  />
                  <input
                    type="number"
                    placeholder="MRP"
                    className="w-1/4 border border-pink-300 p-2 rounded-md"
                    value={variant.oldPrice}
                    onChange={(e) =>
                      handleVariantChange(index, "oldPrice", e.target.value)
                    }
                  />
                  <input
                    type="number"
                    placeholder="Stock"
                    className="w-1/4 border border-pink-300 p-2 rounded-md"
                    value={variant.stock}
                    onChange={(e) =>
                      handleVariantChange(index, "stock", e.target.value)
                    }
                  />
                  {index > 0 && (
                    <button
                      type="button"
                      onClick={() => removeVariant(index)}
                      className="bg-red-500 text-white px-2 rounded-md"
                    >
                      X
                    </button>
                  )}
                </div>
              ))}

              <button
                type="button"
                onClick={addVariant}
                className="bg-pink-500 text-white px-4 py-1 rounded-md mt-2"
              >
                + Add Variant
              </button>
            </div>

            <button
              type="submit"
              className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-lg hover:from-red-600 hover:to-pink-600 transition"
            >
              Add Product
            </button>
          </form>
        </div>
        <div className="w-1/3 p-2 justify-center bg-red-100 rounded-2xl">
          <h1 className="text-2xl font-bold mb-4 text-red-500">
            Preview of Your Product
          </h1>

          <div className="rounded-2xl">
            <ProductCard detail={previewData} isPreview={true} />
            {/* <ProductCard detail={all_product[0]} /> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;

{
  /* <ProductCard detail={previewData} /> */
}
