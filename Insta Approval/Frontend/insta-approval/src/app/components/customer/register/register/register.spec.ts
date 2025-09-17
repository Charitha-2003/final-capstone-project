import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegisterComponent } from './register'; // <-- updated
import { provideZonelessChangeDetection } from '@angular/core';


describe('RegisterComponent', () => {
  let component: RegisterComponent;           // <-- updated
  let fixture: ComponentFixture<RegisterComponent>; // <-- updated

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterComponent],
      providers: [provideZonelessChangeDetection()]
    }).compileComponents();

    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

