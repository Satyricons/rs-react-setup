import { useSelector } from 'react-redux';
import type { RootState } from './Store';

export function TotalCost() {
  const items = useSelector((state: RootState) => state.cart.items);
  return items.length > 0 ? (
    <div className="containerCost">
      <p className="containerCost_price">
        Стоимость:{' '}
        {items.reduce((acc, element) => acc + element.product.price * element.count, 0).toFixed(2)}
      </p>
      <p className="containerCost_count">
        Товаров: {items.reduce((acc, element) => acc + element.count, 0)}
      </p>
    </div>
  ) : null;
}
