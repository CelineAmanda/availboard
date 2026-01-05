import {Component, Input, output} from '@angular/core';
import {MatCard} from '@angular/material/card';
import {MatMenu, MatMenuItem, MatMenuTrigger} from '@angular/material/menu';
import {MatIcon} from '@angular/material/icon';
import {Employee} from '../share/model';
import {MatIconButton} from '@angular/material/button';

@Component({
  selector: 'app-employee-card',
  imports: [
    MatCard,
    MatMenuTrigger,
    MatIcon,
    MatMenu,
    MatMenuItem,
    MatIconButton
  ],
  templateUrl: './employee.card.component.html',
  styleUrl: './employee.card.component.css',
})
export class EmployeeCardComponent {


  @Input({ required: true }) emp!: Employee;
  @Input({ required: true }) apiUrl!: string;
  @Input() fallbackAvatarUrl: string = '/avatar.jpg';
  @Input({ required: true }) isAdmin! : boolean;

  edit = output<Employee>();
  remove = output<Employee>();

  getEmployeeImageUrl(): string {
    return `${this.apiUrl}/employees/picture/${this.emp.id}`;
  }

  onImageError(event: Event) {
    (event.target as HTMLImageElement).src = this.fallbackAvatarUrl;
  }

  getFirstLetter(name: string | null | undefined): string {
    return name?.trim()?.[0] ?? '';
  }


  }
