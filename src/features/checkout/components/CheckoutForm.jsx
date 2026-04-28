const CheckoutForm = () => {
  return (
    <form className="flex flex-col" action="">
      <fieldset className="flex flex-col mt-4 gap-2">
        <label className="text-md" htmlFor="number">Número de Tarjeta</label>
        <input
          className="border rounded-lg p-2 text-sm w-full border-gray-200 focus:outline-1 focus:outline-gray-400 bg-gray-100"
          type="text"
          placeholder="1234 5678 9012 3456"
        />
      </fieldset>
    </form>
  );
};

export default CheckoutForm;
