const CheckoutCard = ({ icon, title, description, children }) => {
  return (
    <div className="border border-gray-700/10 rounded-2xl p-6 flex flex-col">
      <div className="flex items-start gap-2">
        <span className="bg-gray-300 p-2 text-black rounded-xl">{icon}</span>
        <div className="flex flex-col items-start">
          <h3 className="text-md">{title}</h3>
          <p className="text-gray-400 text-sm">{description}</p>
        </div>
      </div>

      {children}
    </div>
  );
};

export default CheckoutCard;
