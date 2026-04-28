import CheckoutItem from "./CheckoutItem";

const CheckoutResume = ({ data }) => {
  return (
    <div>
      <div className="flex flex-col gap-2">
        {data?.map((product) => (
          <CheckoutItem product={product} />
        ))}
      </div>
    </div>
  );
};

export default CheckoutResume;
