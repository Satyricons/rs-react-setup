import { Products } from './components/Products.tsx';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole Mini-shop here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */
import './App.css';
import { Provider } from 'react-redux';
import { store } from './components/Store.ts';
import { Cart } from './components/Cart.tsx';
import { ThemeProvider } from './context/ThemeContext.tsx';
import { ThemeToggle } from './components/ThemeToggle.tsx';

export function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <main>
          <header>
            <h1>Mini-shop</h1>
            <Cart />
            <ThemeToggle />
          </header>
          <Products />
        </main>
      </ThemeProvider>
    </Provider>
  );
}
