import { Component } from '@angular/core';
import { Mobile } from '../model/mobile.model';

@Component({
  selector: 'app-mobile-list',
  templateUrl: './mobile-list.component.html',
  styleUrls: ['./mobile-list.component.css']
})
export class MobileListComponent {


  mobiles: Mobile[] = [
    {
      id: 1,
      name: 'iPhone 15 Pro',
      brand: 'Apple',
      price: '₹1,34,900',
      rating: 4.8,
      spec: '128GB ROM, Titanium Design, A17 Pro Chip',
      imageUrl: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500',
      isAvailable: true
    },
    {
      id: 2,
      name: 'Samsung Galaxy S24 Ultra',
      brand: 'Samsung',
      price: '₹1,29,999',
      rating: 4.7,
      spec: '12GB RAM, 256GB ROM, 200MP Camera, Galaxy AI',
      imageUrl: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500',
      isAvailable: true
    },
    {
      id: 3,
      name: 'OnePlus 12',
      brand: 'OnePlus',
      price: '₹64,999',
      rating: 4.5,
      spec: '16GB RAM, Snapdragon 8 Gen 3, Hasselblad Camera',
      isAvailable: false 
    },
    {
      id: 4,
      name: 'Google Pixel 8 Pro',
      brand: 'Google',
      price: '₹1,06,999',
      rating: 4.6,
      spec: '12GB RAM, Tensor G3 Chip, Best-in-class AI Camera',
      imageUrl: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500',
      isAvailable: true
    },
    {
      id: 5,
      name: 'Xiaomi 14 Ultra',
      brand: 'Xiaomi',
      price: '₹99,999',
      rating: 4.4,
      spec: '16GB RAM, Leica Quad Camera Setup',
      isAvailable: false 
    },
    {
      id: 6,
      name: 'Nothing Phone (2)',
      brand: 'Nothing',
      price: '₹37,999',
      rating: 4.3,
      spec: '12GB RAM, Glyph Interface, Transparent Design',
      imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
      isAvailable: true
    },
    {
      id: 7,
      name: 'Vivo X100 Pro',
      brand: 'Vivo',
      price: '₹89,999',
      rating: 4.6,
      spec: '16GB RAM, ZEISS APO Telephoto Camera, Dimensity 9300',
      isAvailable: false 
    },
    {
      id: 8,
      name: 'iQOO 12 5G',
      brand: 'iQOO',
      price: '₹52,999',
      rating: 4.4,
      spec: '12GB RAM, Snapdragon 8 Gen 3, Supercomputing Chip Q1',
      imageUrl: 'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500',
      isAvailable: true
    },
    {
      id: 9,
      name: 'Realme GT 6',
      brand: 'Realme',
      price: '₹40,999',
      rating: 4.2,
      spec: '12GB RAM, Snapdragon 8s Gen 3, 6000 nits Display',
      isAvailable: false 
    },
    {
      id: 10,
      name: 'Motorola Edge 50 Ultra',
      brand: 'Motorola',
      price: '₹59,999',
      rating: 4.5,
      spec: '16GB RAM, Real Wood Finish, 125W Fast Charging',
      imageUrl: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=500',
      isAvailable: true
    }
  ];

  handleEdit(mobile: Mobile) {
    alert(`Editing details for: ${mobile.name}`);
  }

  handleRemove(id: number) {
    const isConfirmed = confirm('Are you sure you want to remove this mobile card?');
    if (isConfirmed) {
      this.mobiles = this.mobiles.filter(m => m.id !== id);
    }
  }
}