import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategoryColumn } from './category-column';

describe('CategoryColumn', () => {
  let component: CategoryColumn;
  let fixture: ComponentFixture<CategoryColumn>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoryColumn]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CategoryColumn);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
