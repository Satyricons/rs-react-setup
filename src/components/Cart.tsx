import { CartItems } from './CartItems';
import { TotalCost } from './TotalCost';

export function Cart() {
  return (
    <div className="containerCart">
      <CartItems />
      <TotalCost />
    </div>
  );
}
