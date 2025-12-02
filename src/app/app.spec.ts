import { ComponentFixture, TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {


  let fixture: ComponentFixture<App>;
  let compiled: HTMLElement;


  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    compiled = fixture.nativeElement as HTMLElement;
  });

  it('should create the app', () => {

    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should be 3', () => {

    // A = Arrange
    const num1 = 1;
    const num2 = 2;

    // A = Act
    const result = num1 + num2;

    // A = Assert
    if (result !== 3) {
      throw new Error('No es 3')
    }
    expect(result).toBe(3)
  })

  it(`should have the 'zoneless-calculator' title`, () => {

    const app = fixture.componentInstance;
    expect(app.title).toEqual('zoneless-calculator');
  })


  it('should render router-outlet', async () => {

    expect(compiled.querySelector('router-outlet')).not.toBeNull();
  })

  it('should render router-outler wrapped with css class', () => {

      const divElement = compiled.querySelector('div');
      const mustHaveClasses =
      "min-w-screen min-h-screen bg-slate-600 flex items-center justify-center px-5 py-5".split('');

      expect(divElement).not.toBeNull();
    /* Es importante el orden de los test. En este caso mustHaveClasses tiene las clases iniciales que tiene el div,
     * Por lo que si ponemos una clase nueva a posteriori, fallaría
     * Por eso, si esperamos que el div actual tenga todas las clases iniciales ni más ni menos, puede fallar
     * En cambio, si miramos que las clases iniciales estén todas dentro del div, se pueden añadir nuevas.
     */


    // divElement?.classList.forEach((className) => {
    //   expect(mustHaveClasses).toContain(className);
    // })

     mustHaveClasses.forEach(className => {
      expect(divElement?.classList.value).toContain(className);
     })
    })

    it('should contain the "buy me a beer" link', () => {


    let anchorElement = compiled.querySelector('a');

    expect(anchorElement).not.toBeNull();

    expect(anchorElement?.title).toBe('Buy me a beer')
    expect(anchorElement?.href).toBe('https://www.buymeacoffee.com/scottwindon');
    expect(anchorElement?.getAttribute('href')).toBe('https://www.buymeacoffee.com/scottwindon');
    })

  });

