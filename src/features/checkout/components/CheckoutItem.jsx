import { LuPackage } from "react-icons/lu";

const CheckoutItem = ({ product }) => {
  return (
    <div className="flex items-center">
      <div className="flex gap-4">
        <span className="flex items-center justify-between bg-gray-200 p-6 rounded-2xl text-2xl text-gray-500">
          <LuPackage />
        </span>{" "}
        <div className="flex justify-between w-full gap-2">
          <h4 className="text-sm">{product.title}</h4>
          <p>${product.price}</p>
        </div>
      </div>
    </div>
  );
};

export default CheckoutItem;
