import { Component, signal, computed } from '@angular/core';

interface Product {
  name: string;
  price: number;
  qty: number;
}

@Component({
  selector: 'app-let-demo',
  templateUrl: './let-demo.component.html',
  styleUrl: './let-demo.component.scss',
})
export class LetDemoComponent {
  firstName = signal('Jane');
  lastName = signal('Doe');
  taxRate = signal(0.2);

  products = signal<Product[]>([
    { name: 'Widget', price: 9.99, qty: 3 },
    { name: 'Gadget', price: 24.5, qty: 1 },
    { name: 'Doohickey', price: 4.75, qty: 5 },
  ]);

  subtotal = computed(() =>
    this.products().reduce((sum, p) => sum + p.price * p.qty, 0)
  );
}
