import { useDispatch, useSelector } from 'react-redux';
import { addProduct, deleteAllProduct, deleteProduct, type RootState } from './Store';

export function CartItems() {
  const dispatch = useDispatch();
  const items = useSelector((state: RootState) => state.cart.items);

  return (
    <>
      {items.map((element) => {
        return (
          <li key={element.product.id}>
            {element.product.title} x
            <button
              onClick={() => {
                dispatch(deleteProduct(element.product.id));
              }}
            >
              -
            </button>
            {element.count} шт.
            <button
              onClick={() => {
                dispatch(addProduct(element.product));
              }}
            >
              +
            </button>
            <button
              value={element.product.id}
              onClick={() => {
                dispatch(deleteAllProduct(element.product.id));
              }}
            >
              ❌️
            </button>
          </li>
        );
      })}
    </>
  );
}
