import { LuCreditCard } from "react-icons/lu";
import CheckoutCard from "../features/checkout/components/CheckoutCard";
import CheckoutForm from "../features/checkout/components/CheckoutForm";
import CheckoutResume from "../features/checkout/components/CheckoutResume";
import PageHeader from "../shared/components/PageHeader";
import { useFetch } from "../shared/hooks/useFetch";
import { CiShoppingCart } from "react-icons/ci";

const Checkout = () => {
  const PRODUCTS_API = "https://fakestoreapi.com/products/";
  const { data } = useFetch(PRODUCTS_API);
  return (
    <>
      <PageHeader
        title="Checkout"
        description="Completa tu compra de forma segura"
      />
      <section className="flex gap-2 mx-auto justify-between">
        <CheckoutCard
          icon={<LuCreditCard />}
          title="Información de Pago"
          description="Ingresa los datos de tu tarjeta"
        >
          <CheckoutForm />
        </CheckoutCard>

        <CheckoutCard
          icon={<CiShoppingCart />}
          title="Resumen del Pedido"
          description="3 productos"
        >
          <CheckoutResume data={data} />
        </CheckoutCard>
      </section>
    </>
  );
};

export default Checkout;
