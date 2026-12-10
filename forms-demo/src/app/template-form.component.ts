// დემონსტრაცია 1: შაბლონური ფორმა (Template-driven).
// ფორმის სტრუქტურა და ვალიდაციის წესები აღწერილია HTML შაბლონში,
// კლასში კი მხოლოდ მონაცემთა მოდელი და გაგზავნის ლოგიკაა.
import { Component } from '@angular/core';
// FormsModule უზრუნველყოფს ngModel და ngForm დირექტივებს. NgForm გამოიყენება submit(form) მეთოდის ტიპად.
import { FormsModule, NgForm } from '@angular/forms';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-template-form',
  standalone: true,
  imports: [FormsModule, JsonPipe],
  template: `
    <section class="card">
      <h2>შაბლონური ფორმა</h2>

      <!--
        #f="ngForm": ფორმის ობიექტი ხელმისაწვდომი ხდება შაბლონში (valid, invalid, touched და სხვა).
        (ngSubmit): გაგზავნის დამუშავება; ფორმა გადაეცემა submit მეთოდს.
        novalidate: გამორთავს ბრაუზერის სტანდარტულ შეტყობინებებს, რომ ჩანდეს Angular-ის ვალიდაცია.
      -->
      <form #f="ngForm" (ngSubmit)="submit(f)" novalidate>

        <!--
          [(ngModel)]: ორმხრივი მიბმა ველსა და model.fullName-ს შორის.
          name ატრიბუტი სავალდებულოა, რადგან ngModel მისით აღრიცხავს ველს ფორმაში.
          required და minlength: ვალიდაცია HTML ატრიბუტებით.
          #fullName="ngModel": ველის მდგომარეობა და შეცდომები ხელმისაწვდომი ხდება შაბლონში.
        -->
        <label>
          სახელი და გვარი
          <input name="fullName" [(ngModel)]="model.fullName" #fullName="ngModel" required minlength="3" />
        </label>
        <!--
          შეცდომა ნაჩვენებია მხოლოდ მაშინ, როცა ველი არასწორია და მომხმარებელმა
          უკვე შეეხო მას (touched) ან სცადა გაგზავნა (submitted).
          errors-ის გასაღები ემთხვევა ვალიდატორის სახელს (required, minlength).
        -->
        @if (fullName.invalid && (fullName.touched || submitted)) {
          <small class="error">
            @if (fullName.errors?.['required']) { სახელი და გვარი სავალდებულოა }
            @else if (fullName.errors?.['minlength']) { შეიყვანეთ მინიმუმ 3 სიმბოლო }
          </small>
        }

        <!-- email ატრიბუტი ამატებს ელფოსტის ფორმატის ვალიდატორს -->
        <label>
          ელფოსტა
          <input name="email" type="email" [(ngModel)]="model.email" #email="ngModel" required email />
        </label>
        @if (email.invalid && (email.touched || submitted)) {
          <small class="error">
            @if (email.errors?.['required']) { ელფოსტა სავალდებულოა }
            @else if (email.errors?.['email']) { ელფოსტის ფორმატი არასწორია }
          </small>
        }

        <label>
          პაროლი
          <input name="password" type="password" [(ngModel)]="model.password" #password="ngModel" required minlength="6" />
        </label>
        @if (password.invalid && (password.touched || submitted)) {
          <small class="error">
            @if (password.errors?.['required']) { პაროლი სავალდებულოა }
            @else if (password.errors?.['minlength']) { პაროლი უნდა შეიცავდეს მინიმუმ 6 სიმბოლოს }
          </small>
        }

        <!-- min="18": რიცხვითი ველის მინიმალური მნიშვნელობის ვალიდაცია -->
        <label>
          ასაკი
          <input name="age" type="number" [(ngModel)]="model.age" #age="ngModel" required min="18" />
        </label>
        @if (age.invalid && (age.touched || submitted)) {
          <small class="error">
            @if (age.errors?.['required']) { ასაკი სავალდებულოა }
            @else if (age.errors?.['min']) { რეგისტრაციისთვის საჭიროა მინიმუმ 18 წელი }
          </small>
        }

        <button type="submit">რეგისტრაცია</button>
      </form>

      <!-- წარმატებული გაგზავნის შემდეგ ნაჩვენებია დამუშავებული მონაცემები (პაროლის გარეშე) -->
      @if (result) {
        <p class="success">მონაცემები მიღებულია:</p>
        <pre>{{ result | json }}</pre>
      }
    </section>
  `,
})
export class TemplateFormComponent {
  // მონაცემთა მოდელი, რომელსაც ngModel უკავშირდება
  model = { fullName: '', email: '', password: '', age: null as number | null };

  // გაგზავნის მცდელობის მარკერი: ცარიელი ფორმის გაგზავნისას ყველა შეცდომის საჩვენებლად
  submitted = false;

  // გაგზავნილი მონაცემები, რომლებიც ჩანს გვერდზე
  result: { fullName: string; email: string; age: number | null } | null = null;

  submit(form: NgForm): void {
    this.submitted = true;

    // ფორმის დადასტურება: არასწორი ფორმა არ მუშავდება
    if (form.invalid) {
      return;
    }

    // რეალურ აპლიკაციაში აქ მონაცემები გადაეცემოდა სერვისს (HTTP მოთხოვნა).
    // პაროლი შეგნებულად არ გამოდის შედეგში.
    const { fullName, email, age } = this.model;
    this.result = { fullName, email, age };
  }
}
