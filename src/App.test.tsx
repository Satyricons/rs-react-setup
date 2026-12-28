import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, beforeEach } from 'vitest';
import { App } from './App';

describe('App', () => {
  beforeEach(() => {
    document.documentElement.dataset.theme = 'light';
  });

  it('рендерит заголовок и пустую корзину', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /mini-shop/iu })).toBeInTheDocument();
    expect(screen.getByText(/В корзине нет товаров/iu)).toBeInTheDocument();
  });

  it('добавляет товар, меняет количество и удаляет из корзины', () => {
    render(<App />);

    const buyButtons = screen.getAllByRole('button', { name: /купить/iu });
    fireEvent.click(buyButtons[0]);

    expect(screen.getByText(/Стоимость:/iu)).toBeInTheDocument();
    expect(screen.getByText(/Товаров: 1/iu)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '+' }));
    expect(screen.getByText(/Товаров: 2/iu)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '-' }));
    expect(screen.getByText(/Товаров: 1/iu)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /❌/iu }));
    expect(screen.getByText(/В корзине нет товаров/iu)).toBeInTheDocument();
  });

  it('переключает тему через Context API', () => {
    render(<App />);

    expect(document.documentElement.dataset.theme).toBe('light');

    fireEvent.click(screen.getByRole('button', { name: /☀️|🌙/iu }));

    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  it('фильтрует товары по категории через <select>', () => {
    render(<App />);

    const select = screen.getByRole('combobox');
    fireEvent.change(select, { target: { value: 'electronics' } });

    expect(screen.getByRole('option', { name: 'electronics' })).toBeInTheDocument();
  });
});
