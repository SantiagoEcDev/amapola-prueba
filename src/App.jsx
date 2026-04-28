import { Route, Routes } from "react-router-dom";
import Wallet from "./app/Wallet";
import Checkout from "./app/Checkout";
import Layout from "./shared/components/Layout";

function App() {
  return (
      <Routes>
        <Route>
          <Route path="/" element={<Layout />}>
            <Route index element={<Wallet />} />
            <Route path="checkout" element={<Checkout />} />
          </Route>
        </Route>
      </Routes>
  );
}

export default App;
