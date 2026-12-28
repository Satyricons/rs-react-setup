import { useDispatch, useSelector } from 'react-redux';
import { addProduct, deleteAllProduct, deleteProduct, type RootState } from './Store';

export function CartItems() {
  const dispatch = useDispatch();
  const items = useSelector((state: RootState) => state.cart.items);

  return items.length === 0 ? (
    <p>В корзине нет товаров</p>
  ) : (
    <ul>
      {items.map((element) => {
        return (
          <li key={element.product.id}>
            <span className="cartItemTitle">{element.product.title}</span>
            <div className="cartControls">
              <button
                onClick={() => {
                  dispatch(deleteProduct(element.product.id));
                }}
              >
                -
              </button>
              <span>{element.count} шт.</span>
              <button
                onClick={() => {
                  dispatch(addProduct(element.product));
                }}
              >
                +
              </button>
              <button
                onClick={() => {
                  dispatch(deleteAllProduct(element.product.id));
                }}
              >
                ❌️
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
