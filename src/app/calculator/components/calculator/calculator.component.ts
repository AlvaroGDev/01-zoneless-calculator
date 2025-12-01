import { ChangeDetectionStrategy, Component, computed, inject, viewChildren } from '@angular/core';
import { CalculatorButtonComponent } from '../calculator-button/calculator-button.component';
import { Calculator } from '@/calculator/services/calculator';

@Component({
  selector: 'calculator',
  standalone: true,
  imports: [CalculatorButtonComponent],
  templateUrl: './calculator.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keyup)': 'handleKeyboardEvent($event)'
  },
})
export class CalculatorComponent {

  private calculatorService = inject(Calculator);

  public calculatorButtons = viewChildren(CalculatorButtonComponent)


  public resultText = computed( () => this.calculatorService.resultText());
  public subResultText = computed( () => this.calculatorService.subResultText());
  public lastOperator = computed( () => this.calculatorService.lastOperator());
  // get resultText() {
  //   return this.calculatorService.resultText;
  // }

  handleClick(key: string) {
   this.calculatorService.constructNumber(key);
  }

  //@HostListener('document:keyup', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {

    const keyEquivalents: Record<string, string> = {
      Escape: 'C',
      Clear: 'C',
      X: '*',
      '/': '÷',
      Enter: '='
    };

    const key = event.key;
    const keyValue = keyEquivalents[key] ?? (event as KeyboardEvent).key;
      console.log('Tecla original:', key, 'Tecla transformada:', keyValue);
    this.handleClick(keyValue);

    this.calculatorButtons().forEach(button => {
      button.keyboardPressedStyle(key)

    })



  }




}


