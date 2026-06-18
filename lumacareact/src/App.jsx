import { BrowserRouter, Routes, Route } from 'react-router-dom';

import NavBar from './components/NavBar/NavBar';

import ItemListContainer from './containers/ItemListContainer/ItemListContainer';
import ItemDetailContainer from './containers/ItemDetailContainer/ItemDetailContainer';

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
          path="*"
          element={<NotFound />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;