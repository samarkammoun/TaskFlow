import { Component , input, output, effect} from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Project } from '../../models/project.model';

type ProjectStatus = 'En attente' | 'En cours' | 'Terminé';

export type ProjectFormValue = {
  name: string;
  description: string;
  status: ProjectStatus;
  startDate: string;
  budget: number;
};

type ProjectFormDraft = Omit<ProjectFormValue, 'status'> & {
  status: ProjectStatus | '';
};

@Component({
  selector: 'app-project-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './project-form.html',
  styleUrl: './project-form.css',
})
export class ProjectForm {
  constructor() {
    effect(() => {
      const currentProject = this.projectToEdit();

      if (currentProject) {
        this.project = {
          name: currentProject.name,
          description: currentProject.description,
          status: currentProject.status,
          startDate: currentProject.startDate,
          budget: currentProject.budget,
        };
      } else {
        this.project = {
          name: '',
          description: '',
          status: '',
          startDate: '',
          budget: 0,
        };
      }
    });
  }

  project = {
    name: '',
    description: '',
    status: '',
    startDate: '',
    budget: 0,
  };

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      return;
    }

    this.projectSubmitted.emit({
      ...this.project,
      status: this.project.status as ProjectStatus,
      budget: Number(this.project.budget),
    });

    form.resetForm({
      name: '',
      description: '',
      status: '',
      startDate: '',
      budget: 0,
    });
  }

  projectToEdit = input<Project | null>(null);

  projectSubmitted = output<ProjectFormValue>();
}
