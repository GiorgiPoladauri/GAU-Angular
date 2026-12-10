// ძირითადი კომპონენტი. მისი დანიშნულებაა ორივე ფორმის ერთ გვერდზე გამოჩენა,
// რათა დემონსტრაციისას შესაძლებელი იყოს ორი მიდგომის პირდაპირი შედარება.
import { Component } from '@angular/core';
import { TemplateFormComponent } from './template-form.component';
import { ReactiveFormComponent } from './reactive-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  // standalone კომპონენტში გამოსაყენებელი კომპონენტები უნდა იყოს imports-ში
  imports: [TemplateFormComponent, ReactiveFormComponent],
  template: `
    <main>
      <h1>Angular ფორმები</h1>
      <p class="lead">
        ერთი და იგივე რეგისტრაციის ფორმა ორი მიდგომით: შაბლონური (Template-driven) და რეაქტიული (Reactive).
      </p>
      <div class="grid">
        <app-template-form />
        <app-reactive-form />
      </div>
    </main>
  `,
})
export class AppComponent {}
