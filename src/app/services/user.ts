import { inject, Injectable, signal } from '@angular/core';
import { SupabaseService } from './supabase';

@Injectable({
  providedIn: 'root'
})
export class User {
  supabaseService = inject(SupabaseService);

  logged_in = signal(false);
  inner = signal<any>({});

  cart = signal<number[]>([]);
  priceOfCart = signal(0);

  constructor() {
    this.try_from_storage();
  }

  public async try_from_storage() {
    const phone = localStorage.getItem("phone");
    const password = localStorage.getItem("pass");

    const user = await this.supabaseService.load_user(Number(phone), String(password));

    if (user) {
      this.inner.set(user);
      this.logged_in.set(true);
    }

    const cart = localStorage.getItem("cart");
    const cart_value = localStorage.getItem("cart_value");

    if (cart) {
      this.cart.set(JSON.parse(cart));
      this.priceOfCart.set(Number(cart_value));
    }
  }

  public log_in(user: any) {
    this.inner.set(user);
    this.logged_in.set(true);
  }

  public log_out() {
    this.inner.set({});
    this.logged_in.set(false);

    localStorage.removeItem("phone");
    localStorage.removeItem("pass");
  }

  AddProduct(x: number) {
    this.cart.update(y => [...y, x]);
    this.PriceOfProducts();

    alert("Added product to cart!");

    localStorage.setItem("cart", JSON.stringify(this.cart()));
    localStorage.setItem("cart_value", this.priceOfCart().toFixed(2));
  }

  RemoveProduct(x: number) {
    this.cart.update(y => y.filter(v => v != x));
    this.PriceOfProducts();

    localStorage.setItem("cart", JSON.stringify(this.cart()));
    localStorage.setItem("cart_value", this.priceOfCart().toFixed(2));
  }

  PriceOfProducts() {
    this.priceOfCart.set(0);

    for (var id of this.cart()) {
      const prod = this.supabaseService.products().find(x => x.id == id);
      this.priceOfCart.update(x => x + prod.price);
    }

    this.cart.update(x => x.sort((a, b) => a - b));
  }
}
