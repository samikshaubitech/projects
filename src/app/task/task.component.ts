import { Component, OnInit } from '@angular/core';
import { PersonService } from '../person.service';

interface Task {
  id: number;
  task: string;
  assigned_person?: number | null;
  assignperson_name?: string;
  status: string;
  assigned_date?: string;
  complete_date?: string;
  designation?: string;
  filteredPersons?: Person[];  
}

interface Person {
  id: number;
  assigned_person: string;
  designation: string;
}

@Component({
  selector: 'app-task',
  templateUrl: './task.component.html',
  styleUrls: ['./task.component.css']
})
export class TaskComponent implements OnInit {
  taskName: string = '';
  tasks: Task[] = [];
  persons: Person[] = [];
  designation: string[] = [];
  statuses: string[] = ['Unassigned', 'Pending', 'Completed'];

  constructor(private personService: PersonService) {}

  ngOnInit(): void {
    this.loadTasks();
    this.loadPersons();
  }

  loadPersons() {
    this.personService.getPersons().subscribe((res: Person[]) => {
      this.persons = res;

      this.designation = [...new Set(res.map(p => p.designation))];
    });
  }

  loadTasks() {
    this.personService.getTasks().subscribe((res: Task[]) => {
      this.tasks = res;
    });
  }

  addTask() {
    if (!this.taskName.trim()) return;

    this.personService.addTask(this.taskName).subscribe(() => {
      this.taskName = '';
      this.loadTasks();
    });
  }

  updateTask(task: Task) {
  
  if (!task.assigned_person) {
    task.status = 'Unassigned';
    task.assigned_date = undefined;
    task.complete_date = undefined;
  } 

  else if (task.assigned_person && task.status !== 'Completed') {
    task.status = 'Pending';
    if (!task.assigned_date) {
      task.assigned_date = new Date().toISOString().slice(0, 19).replace("T", " ");
    }
  }
  
  if (task.status === 'Completed') {
    task.complete_date = new Date().toISOString().slice(0, 19).replace("T", " ");
  }


  this.personService.updateTask({
    id: task.id,
    assignperson: task.assigned_person,
    status: task.status,
    assigned_date: task.assigned_date,
    complete_date: task.complete_date
  }).subscribe((res: any) => {
    if (res.error) {
      alert(res.error);
    }
  
  });

  }


  ondesignationchange(task: Task) {
    if (task.designation) {
      task.filteredPersons = this.persons.filter(
        p => p.designation === task.designation
      );
    } else {
      task.filteredPersons = [];
    }
    task.assigned_person = null; 
  }
}
