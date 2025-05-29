import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { Person } from '../person';

@Injectable({
  providedIn: 'root'
})
export class PeopleService {
  private people: Person[] = [
    { id: 1, name: 'Alice', age: 30, email: 'alice@example.com' },
    { id: 2, name: 'Bob', age: 25, phone: '123-456-7890' }
  ];

  // Get all people
  getPeople(): Observable<Person[]> {
    return of(this.people);
  }

  // Get person by id
  getPerson(id: number): Observable<Person | undefined> {
    const person = this.people.find(p => p.id === id);
    return of(person);
  }

  // Add a new person
  addPerson(person: Person): Observable<Person> {
    // Simple id generation - increment max id by 1
    const newId = this.people.length > 0 ? Math.max(...this.people.map(p => p.id)) + 1 : 1;
    const newPerson = { ...person, id: newId };
    this.people.push(newPerson);
    return of(newPerson);
  }

  // Update an existing person
  updatePerson(updatedPerson: Person): Observable<Person> {
    const index = this.people.findIndex(p => p.id === updatedPerson.id);
    if (index !== -1) {
      this.people[index] = updatedPerson;
      return of(updatedPerson);
    } else {
      return throwError(() => new Error('Person not found'));
    }
  }

  // Delete a person by id
  deletePerson(id: number): Observable<boolean> {
    const index = this.people.findIndex(p => p.id === id);
    if (index !== -1) {
      this.people.splice(index, 1);
      return of(true);
    } else {
      return throwError(() => new Error('Person not found'));
    }
  }
}
