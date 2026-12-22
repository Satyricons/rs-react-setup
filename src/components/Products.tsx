import { useSelector, useDispatch } from 'react-redux';
import { type RootState, setCategory, addProduct } from './Store';
import { CATEGORIES } from '../data/constants';

export function Products() {
  const { items, selectedCategory } = useSelector((state: RootState) => state.products);
  // const { items: cart } = useSelector((state: RootState) => state.cart)

  const filteredProducts =
    selectedCategory === 'all'
      ? items
      : items.filter((element) => element.category === selectedCategory);
  const dispatch = useDispatch();

  return (
    <>
      <select onChange={(e) => dispatch(setCategory(e.target.value))}>
        {CATEGORIES.map((element) => (
          <option key={element} value={element}>
            {' '}
            {element}
          </option>
        ))}
      </select>

      <ul className="listProducts">
        {filteredProducts.map((product) => {
          return (
            <>
              <li value={product.id} key={product.id}>
                <h3>{product.title}</h3>
                <p>{product.price} $</p>
                <img src={product.image} alt="" />
                <button
                  onClick={() => {
                    dispatch(addProduct(product));
                  }}
                >
                  Купить
                </button>
              </li>
            </>
          );
        })}
      </ul>
    </>
  );
}
