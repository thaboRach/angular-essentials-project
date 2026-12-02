import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InvestmentResultsService } from '../investment-results/investment-results.service';

@Component({
  selector: 'app-user-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css',
})
export class UserInputComponent {
  initialInvestment = signal('0');
  annualInvestment = signal('0');
  expectedReturn = signal('5');
  duration = signal('10');
  private investmentResultsService = inject(InvestmentResultsService);

  onSubmit() {
    // this.calculate.emit({
    //   annualInvestment: Number(this.annualInvestment()),
    //   duration: Number(this.duration()),
    //   initialInvestment: Number(this.initialInvestment()),
    //   expectedReturn: Number(this.expectedReturn()),
    // });
    this.investmentResultsService.calculateInvestmentResults({
      annualInvestment: Number(this.annualInvestment),
      duration: Number(this.duration),
      initialInvestment: Number(this.initialInvestment),
      expectedReturn: Number(this.expectedReturn),
    });
  }
}
