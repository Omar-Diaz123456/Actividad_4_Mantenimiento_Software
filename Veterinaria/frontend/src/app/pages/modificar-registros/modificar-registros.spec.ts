import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModificarRegistros } from './modificar-registros';

describe('ModificarRegistros', () => {
  let component: ModificarRegistros;
  let fixture: ComponentFixture<ModificarRegistros>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModificarRegistros],
    }).compileComponents();

    fixture = TestBed.createComponent(ModificarRegistros);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
