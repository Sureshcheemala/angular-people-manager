import { Component, OnInit } from '@angular/core';
import { PeopleService } from '../services/people.services';
import { Person } from '../person';

@Component({
  selector: 'app-person-list',
  templateUrl: './person-list.component.html',
  styleUrls: ['./person-list.component.css']
})
export class PeopleListComponent implements OnInit {
  people: Person[] = [];
  loading = false;
  errorMessage = '';

  constructor(private peopleService: PeopleService) {}

  ngOnInit(): void {
    this.loadPeople();
  }

  loadPeople(): void {
    this.loading = true;
    this.errorMessage = '';
    this.peopleService.getPeople().subscribe({
      next: data => {
        this.people = data;
        this.loading = false;
      },
      error: err => {
        this.errorMessage = 'Failed to load people.';
        console.error(err);
        this.loading = false;
      }
    });
  }
}
