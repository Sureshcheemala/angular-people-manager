import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PeopleService } from '../services/people.services';

@Component({
  selector: 'app-person-delete',
  templateUrl: './person-delete.component.html',
  styleUrls: ['./person-delete.component.css']
})
export class PersonDeleteComponent implements OnInit {
  personId!: number;
  personName: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private peopleService: PeopleService
  ) {}

  ngOnInit(): void {
    // Get person ID from route params (assuming route: /person-delete/:id)
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.personId = +id;
        // Optional: fetch person details by ID to display name
        this.peopleService.getPerson(this.personId).subscribe(person => {
          if (person) {
            this.personName = person.name;
          }
        });
      }
    });
  }

  confirmDelete(): void {
    this.peopleService.deletePerson(this.personId).subscribe(() => {
      alert('Person deleted successfully!');
      this.router.navigate(['/people']);
    });
  }

  cancel(): void {
    this.router.navigate(['/people']);
  }
}
