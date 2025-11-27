import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Liststatut } from './liststatut';

describe('Liststatut', () => {
  let component: Liststatut;
  let fixture: ComponentFixture<Liststatut>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Liststatut]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Liststatut);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
