import { ChangeDetectionStrategy, Component, HostBinding, input, output, ViewEncapsulation, viewChild, ElementRef, signal } from '@angular/core';

@Component({
  selector: 'calculator-button',
  imports: [],
  templateUrl: './calculator-button.component.html',
  styleUrl: './calculator-button.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'border-r border-b border-indigo-400',
    '[class.w-2/4]': 'isDoubleSize()',
    '[class.w-1/4]': '!isDoubleSize()'
  },
})
export class CalculatorButtonComponent {

  public isPressed = signal(false);

  public onClick = output<string>();
  public contentValue = viewChild<ElementRef<HTMLButtonElement>>('button');


  // Atributo para aplicar o no "isCommand". Si es string y está vacía, es true. Si es boolean, toma su valor. Si es string y no está vacía, es false.
  // Si es un string 'false' o 'true' toma como booleano

  public isCommand = input(false, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  });

  public isDoubleSize = input(false, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  })

  // HostBinding evaluará en base a lo que devuelva isCommand (true o false) y le aplicará o no la clase is-command.
  // Es una forma de aplicar la clase condicionalmente en base a lo que le pasemos al llamar al componente.


  // @HostBinding('class.is-command') get commandStyle(){
  //   return this.isCommand();
  // }

  // @HostBinding('class.w-2/4') get doubleSizeStyle() {
  //   return this.isDoubleSize();
  // }

  handleClick() {
    if (!this.contentValue()?.nativeElement) {
      return;
    }

    const value = this.contentValue()!.nativeElement.innerText;

    this.onClick.emit(value.trim());
  }

  public keyboardPressedStyle(key: string) {
    if (!this.contentValue()) return;

    const value = this.contentValue()!.nativeElement.innerText;

    if(value !== key) return;

    this.isPressed.set(true);

    setTimeout(() => {
      this.isPressed.set(false)
    }, 100)
  }

}
