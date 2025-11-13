import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../services/cart.service';
import { DiscountPipe } from '../pipes/discount.pipe';

@Component({
  selector: 'app-cart-details',
  standalone: true,
  imports: [CommonModule, DiscountPipe],
  templateUrl: './cart-details.component.html',
  styleUrls: ['./cart-details.component.css']
})
export class CartDetailsComponent implements OnInit {
  cart: any;
  loading = true;
  error = '';

  constructor(private route: ActivatedRoute, private cartService: CartService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.cartService.getCartById(id).subscribe({
      next: (data: any) => { this.cart = data; this.loading = false; },
      error: () => { this.error = 'Failed to load cart details'; this.loading = false; }
    });
  }
}
