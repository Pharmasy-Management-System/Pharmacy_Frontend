import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReviewService } from '../../../core/services/review.service';
import { AuthService } from 'src/app/services/auth.service';

 
interface ReviewSummary {
  averageRating: number;
  totalReviews: number;
  ratingDistribution: Record<number, number>;
  recentReviews: any[];
}
 
@Component({
  selector: 'app-review-section',
  templateUrl: './review-section.component.html',
  styleUrls: ['./review-section.component.scss']
})
export class ReviewSectionComponent implements OnInit {
  @Input() medicineId!: number;
  @Input() medicineName = '';
 
  reviewSummary: ReviewSummary | null = null;
  reviewForm!: FormGroup;
  isLoading = false;
  isSubmitting = false;
  successMessage = '';
  errorMessage = '';
  hoverRating = 0;
  selectedRating = 0;
  isLoggedIn = false;
 
  constructor(
    private fb: FormBuilder,
    private reviewService: ReviewService,
    private authService: AuthService
  ) {}
 
  ngOnInit(): void {
    //this.isLoggedIn = this.authService.isLoggedIn;
    this.reviewForm = this.fb.group({
      rating: [0, [Validators.required, Validators.min(1), Validators.max(5)]],
      title: ['', [Validators.maxLength(255)]],
      comment: ['', [Validators.maxLength(2000)]]
    });
    this.loadReviews();
  }
 
  loadReviews(): void {
    this.isLoading = true;
    this.reviewService.getMedicineReviews(this.medicineId).subscribe({
      next: (res) => { this.reviewSummary = res.data; this.isLoading = false; },
      error: () => { this.isLoading = false; }
    });
  }
 
  setRating(rating: number): void {
    this.selectedRating = rating;
    this.reviewForm.patchValue({ rating });
  }
 
  submitReview(): void {
    if (this.reviewForm.invalid || this.selectedRating === 0) {
      this.errorMessage = 'Please select a star rating.';
      return;
    }
    this.isSubmitting = true;
    this.errorMessage = '';
    const dto = { medicineId: this.medicineId, ...this.reviewForm.value };
 
    this.reviewService.createReview(dto).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.successMessage = 'Review submitted successfully!';
        this.reviewForm.reset();
        this.selectedRating = 0;
        this.loadReviews();
      },
      error: (err) => {
        this.isSubmitting = false;
        this.errorMessage = err.error?.message || 'Failed to submit review.';
      }
    });
  }
 
  markHelpful(reviewId: number): void {
    this.reviewService.markHelpful(reviewId).subscribe({ next: () => this.loadReviews() });
  }
 
  getRatingPercent(rating: number): number {
    if (!this.reviewSummary || this.reviewSummary.totalReviews === 0) return 0;
    return ((this.reviewSummary.ratingDistribution[rating] || 0) / this.reviewSummary.totalReviews) * 100;
  }
 
  getStars(rating: number): string[] {
    return Array(5).fill('').map((_, i) => {
      if (i < Math.floor(rating)) return 'full';
      if (i < rating) return 'half';
      return 'empty';
    });
  }
 
  ratingLabel(rating: number): string {
    const labels: Record<number, string> = { 1: 'Poor', 2: 'Fair', 3: 'Good', 4: 'Very Good', 5: 'Excellent' };
    return labels[rating] || '';
  }
}
