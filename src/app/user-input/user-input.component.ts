import { Component, inject, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InvestmentResultsService } from '../investment-results/investment-results.service';
import { InvestmentValues } from '../investment-results/investment.model';

@Component({
  selector: 'app-user-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css',
})
export class UserInputComponent {
  calculate = output<InvestmentValues>();
  initialInvestment = '0';
  annualInvestment = '0';
  expectedReturn = '5';
  duration = '10';
  private investmentResultsService = inject(InvestmentResultsService);

  onSubmit() {
    this.calculate.emit({
      annualInvestment: Number(this.annualInvestment),
      duration: Number(this.duration),
      initialInvestment: Number(this.initialInvestment),
      expectedReturn: Number(this.expectedReturn),
    });
    // this.investmentResultsService.investmentValues = {
    //   annualInvestment: Number(this.annualInvestment),
    //   duration: Number(this.duration),
    //   initialInvestment: Number(this.initialInvestment),
    //   expectedReturn: Number(this.expectedReturn),
    // };
  }
}
