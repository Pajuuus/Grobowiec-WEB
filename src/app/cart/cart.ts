import { Component, inject } from '@angular/core';
import { DaneService } from '../services/dane';
import { User } from '../services/user';
import { SupabaseService } from '../services/supabase';

@Component({
  imports: [],
  selector: 'cart',
  styleUrl: './cart.css',
  templateUrl: './cart.html',
})
export class Cart {
  public daneService = inject(DaneService);
  private user = inject(User);
  private supabaseService = inject(SupabaseService);

  tempId = 0;

  get_product = (id: number) => this.supabaseService.products().find(x => x.id == id);

  get_products() {
    var occurances: any[] = [];

    this.user.cart().forEach(id => {
        const idx = occurances.findIndex(x => x.id == id);
      
      if (idx != -1) {
        occurances[idx].count += 1;
      } else {
        occurances.push({ id: id, count: 1 });
      }
    });
    
    return occurances;
  }

  open_viewer(id: number) {
    this.daneService.selected_product.set(id);
    this.daneService.search_prompt.set("product")
  }

  alet() {
    alert("Someting went wong");
  }
}
