import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PeopleService } from '../services/people.services';
import { Person } from '../person';

@Component({
  selector: 'app-person-edit',
  templateUrl: './person-edit.component.html',
  styleUrls: ['./person-edit.component.css']
})
export class PersonEditComponent implements OnInit {
  person: Person = { id: 0, name: '', age: 0 };
  isEditMode = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private peopleService: PeopleService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const id = +idParam;
      this.peopleService.getPerson(id).subscribe(person => {
        if (person) {
          this.person = { ...person };
          this.isEditMode = true;
        } else {
          // Redirect if person not found
          this.router.navigate(['/people']);
        }
      });
    }
  }

  savePerson(): void {
    if (this.isEditMode) {
      this.peopleService.updatePerson(this.person).subscribe(() => {
        this.router.navigate(['/people']);
      });
    } else {
      this.peopleService.addPerson(this.person).subscribe(() => {
        this.router.navigate(['/people']);
      });
    }
  }
}
