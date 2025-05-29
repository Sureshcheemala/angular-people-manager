import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { of, throwError } from 'rxjs';

import { PersonListComponent } from './person-list.component';
import { PeopleService } from '../services/people.services';
import { Person } from '../person';

describe('PersonListComponent', () => {
  let component: PersonListComponent;
  let fixture: ComponentFixture<PersonListComponent>;
  let peopleServiceMock: any;

  beforeEach(waitForAsync(() => {
    peopleServiceMock = {
      getPeople: jasmine.createSpy('getPeople').and.returnValue(of([
        { id: 1, name: 'Test User', age: 42 }
      ]))
    };

    TestBed.configureTestingModule({
      declarations: [PersonListComponent],
      providers: [
        { provide: PeopleService, useValue: peopleServiceMock }
      ]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PersonListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load people on init', () => {
    expect(component.people.length).toBe(1);
    expect(component.people[0].name).toBe('Test User');
  });

  it('should handle error when service fails', () => {
    peopleServiceMock.getPeople.and.returnValue(throwError(() => new Error('Service failure')));
    component.loadPeople();
    expect(component.errorMessage).toBe('Failed to load people.');
    expect(component.loading).toBeFalse();
  });
});
