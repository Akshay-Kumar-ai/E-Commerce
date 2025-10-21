import StarIcon from "@mui/icons-material/Star";
import { Link } from "react-router-dom";

const ProductCard = ({ detail, isPreview }) => {
  const details = detail;
  const image = details?.photoUrl;
  const brand = details?.brand;
  const name = details?.name;
  const rating = details?.rating;
  const price = details?.variants?.S?.price;
  const old_price = details?.variants?.S?.old_price;
  const discountedPercentage = Math.floor(100 - (price / old_price) * 100);

  return (
    <div className={isPreview ? "p-1.5 bg-white" : "w-1/4 p-1.5 bg-white"}>
      <Link
        to={`/product/${details._id}`}
        state={{ product: details }} // 👈 pass full detail here
        className="block p-2 rounded-2xl hover:shadow-lg transition"
      >
        <div className="relative w-full">
          <img src={image} alt={name} className="rounded-xl" />

          <div className="absolute bottom-2 left-2 bg-black/40 text-white text-sm px-2 py-1 rounded-lg flex items-center gap-1">
            <StarIcon fontSize="small" />
            {rating}
          </div>
        </div>
        <div>
          <h1 className="font-semibold text-lg">{brand}</h1>
          <h1 className="text-sm">{name}</h1>
          <h1>
            <span className="text-gray-950 font-bold">₹{price}</span>{" "}
            <span className="text-gray-500 line-through">₹{old_price}</span>{" "}
            <span className="text-red-500">({discountedPercentage}% OFF)</span>
          </h1>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
