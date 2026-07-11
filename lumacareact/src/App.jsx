import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Cart from "./pages/Cart";
import NavBar from './components/NavBar/NavBar';
import Checkout from "./pages/Checkout";
import ItemListContainer from './containers/ItemListContainer/ItemListContainer';
import ItemDetailContainer from './containers/ItemDetailContainer/ItemDetailContainer';
import OrderConfirmation from "./pages/OrderConfirmation";
import NotFound from './components/NotFound/NotFound';

function App() {
  return (
    <BrowserRouter>

      <NavBar />

      <Routes>

        <Route
          path="/"
          element={<ItemListContainer />}
        />

        <Route
          path="/categoria/:categoriaId"
          element={<ItemListContainer />}
        />

        <Route
          path="/producto/:productoId"
          element={<ItemDetailContainer />}
        />

        <Route
          path="/cart"
          element={<Cart />}
        />

        <Route
            path="/checkout"
            element={<Checkout />}
        />

        <Route
            path="/order/:orderId"
            element={<OrderConfirmation />}
        />

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;