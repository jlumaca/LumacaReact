import productos from './productos';

export const getProductos = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(productos);
    }, 1000);
  });
};

export const getProductoById = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(
        productos.find(
          p => p.id === Number(id)
        )
      );
    }, 1000);
  });
};