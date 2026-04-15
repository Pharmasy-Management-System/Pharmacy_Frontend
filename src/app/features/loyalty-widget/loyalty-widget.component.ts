import { Component, OnInit } from '@angular/core';
import { LoyaltyService } from 'src/app/core/services/loyalty.service';

 
interface LoyaltySummary {
  currentBalance: number;
  totalEarned: number;
  totalRedeemed: number;
  tier: string;
  recentTransactions: any[];
}
 
@Component({
  selector: 'app-loyalty-widget',
  templateUrl: './loyalty-widget.component.html',
  styleUrls: ['./loyalty-widget.component.scss']
})
export class LoyaltyWidgetComponent implements OnInit {
  summary: LoyaltySummary | null = null;
  isLoading = true;
  showHistory = false;
 
  tierColors: Record<string, string> = {
    Bronze: '#CD7F32', Silver: '#C0C0C0', Gold: '#FFD700', Platinum: '#E5E4E2'
  };
 
  tierMinPoints: Record<string, number> = {
    Bronze: 0, Silver: 1000, Gold: 5000, Platinum: 10000
  };
 
  tierMaxPoints: Record<string, number> = {
    Bronze: 999, Silver: 4999, Gold: 9999, Platinum: 99999
  };
 
  constructor(private loyaltyService: LoyaltyService) {}
 
  ngOnInit(): void {
    this.loyaltyService.getSummary().subscribe({
      next: (res) => { this.summary = res.data; this.isLoading = false; },
      error: () => { this.isLoading = false; }
    });
  }
 
  get tierColor(): string {
    return this.tierColors[this.summary?.tier || 'Bronze'];
  }
 
  get tierProgress(): number {
    if (!this.summary) return 0;
    const min = this.tierMinPoints[this.summary.tier] || 0;
    const max = this.tierMaxPoints[this.summary.tier] || 1000;
    return Math.min(((this.summary.totalEarned - min) / (max - min)) * 100, 100);
  }
 
  getTransactionIcon(type: string): string {
    const icons: Record<string, string> = {
      Earned: '➕', Redeemed: '➖', Expired: '⏰', Bonus: '🎁', Adjustment: '✏️'
    };
    return icons[type] || '•';
  }
}
