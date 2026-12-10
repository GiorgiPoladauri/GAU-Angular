// დემონსტრაცია 2: რეაქტიული ფორმა (Reactive).
// ფორმის მოდელი და ვალიდაცია აღწერილია კლასში, შაბლონი კი მხოლოდ უკავშირდება მას.
import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { JsonPipe } from '@angular/common';

// ველების სახელების ტიპი: hasError მეთოდში არასწორი სახელის გადაცემას კომპილაციისას აჩენს
type Field = 'fullName' | 'email' | 'password' | 'confirmPassword' | 'age';

// საკუთარი ვალიდატორი (Custom Validator).
// ვალიდატორი ფუნქციაა: თუ მონაცემები სწორია, აბრუნებს null-ს,
// წინააღმდეგ შემთხვევაში აბრუნებს შეცდომის ობიექტს. აქ ამოწმებს პაროლისა და დადასტურების თანხვედრას.
// ვალიდატორი მიბმულია მთლიან ჯგუფზე (FormGroup), ამიტომ ორივე ველს ხედავს.
export function passwordMatch(group: AbstractControl): ValidationErrors | null {
  const password = group.get('password')?.value;
  const confirm = group.get('confirmPassword')?.value;
  return password === confirm ? null : { mismatch: true };
}

@Component({
  selector: 'app-reactive-form',
  standalone: true,
  // ReactiveFormsModule უზრუნველყოფს formGroup და formControlName დირექტივებს
  imports: [ReactiveFormsModule, JsonPipe],
  template: `
    <section class="card">
      <h2>რეაქტიული ფორმა</h2>

      <!--
        [formGroup]: შაბლონს უკავშირებს კლასში შექმნილ form ობიექტს.
        შაბლონში ვალიდაციის ატრიბუტები (required, minlength) აღარ არის საჭირო.
      -->
      <form [formGroup]="form" (ngSubmit)="submit()" novalidate>

        <!-- formControlName: ველს უკავშირებს form ჯგუფის შესაბამის FormControl-ს -->
        <label>
          სახელი და გვარი
          <input formControlName="fullName" />
        </label>
        <!--
          hasError (კლასში განსაზღვრული დამხმარე მეთოდი) ამოწმებს,
          აქვს თუ არა ველს მოცემული კოდის შეცდომა და უნდა ჩანდეს თუ არა ის.
        -->
        @if (hasError('fullName', 'required')) { <small class="error">სახელი და გვარი სავალდებულოა</small> }
        @if (hasError('fullName', 'minlength')) { <small class="error">შეიყვანეთ მინიმუმ 3 სიმბოლო</small> }

        <label>
          ელფოსტა
          <input formControlName="email" type="email" />
        </label>
        @if (hasError('email', 'required')) { <small class="error">ელფოსტა სავალდებულოა</small> }
        @if (hasError('email', 'email')) { <small class="error">ელფოსტის ფორმატი არასწორია</small> }

        <label>
          პაროლი
          <input formControlName="password" type="password" />
        </label>
        @if (hasError('password', 'required')) { <small class="error">პაროლი სავალდებულოა</small> }
        @if (hasError('password', 'minlength')) { <small class="error">პაროლი უნდა შეიცავდეს მინიმუმ 6 სიმბოლოს</small> }

        <label>
          პაროლის დადასტურება
          <input formControlName="confirmPassword" type="password" />
        </label>
        @if (hasError('confirmPassword', 'required')) { <small class="error">დაადასტურეთ პაროლი</small> }
        <!-- mismatch არის ჯგუფის დონის შეცდომა, რომელსაც passwordMatch ვალიდატორი აბრუნებს -->
        @if (form.hasError('mismatch') && (form.controls.confirmPassword.touched || submitted)) {
          <small class="error">პაროლები არ ემთხვევა</small>
        }

        <label>
          ასაკი
          <input formControlName="age" type="number" />
        </label>
        @if (hasError('age', 'required')) { <small class="error">ასაკი სავალდებულოა</small> }
        @if (hasError('age', 'min')) { <small class="error">რეგისტრაციისთვის საჭიროა მინიმუმ 18 წელი</small> }

        <button type="submit">რეგისტრაცია</button>
      </form>

      @if (result) {
        <p class="success">მონაცემები მიღებულია:</p>
        <pre>{{ result | json }}</pre>
      }
    </section>
  `,
})
export class ReactiveFormComponent {
  // FormBuilder ამარტივებს FormGroup-ისა და FormControl-ების შექმნას
  private fb = inject(FormBuilder);

  // გაგზავნის მცდელობის მარკერი, იგივე დანიშნულებით, როგორც შაბლონურ ფორმაში
  submitted = false;

  result: { fullName: string; email: string; age: number | null } | null = null;

  // ფორმის მოდელი და ვალიდაციის წესები განსაზღვრულია კლასში.
  // თითოეული ველი: [საწყისი მნიშვნელობა, [ვალიდატორები]].
  // nonNullable ხდის ველებს ტიპობრივად უსაფრთხოს (მნიშვნელობა არ ხდება null reset-ისას).
  form = this.fb.nonNullable.group(
    {
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
      age: [null as number | null, [Validators.required, Validators.min(18)]],
    },
    // მეორე არგუმენტი: ჯგუფის დონის ვალიდატორი (საკუთარი ვალიდატორის დემონსტრაცია)
    { validators: passwordMatch },
  );

  // ერთი ადგილიდან განსაზღვრავს, უნდა ჩანდეს თუ არა შეცდომა:
  // ველს უნდა ჰქონდეს ეს შეცდომა და მომხმარებელს უნდა შეეხოს ველს ან სცადოს გაგზავნა.
  hasError(field: Field, code: string): boolean {
    const control = this.form.controls[field];
    return control.hasError(code) && (control.touched || this.submitted);
  }

  submit(): void {
    this.submitted = true;

    // ფორმის დადასტურება: არასწორი ფორმისას ყველა ველი აღინიშნება შეხებულად,
    // რათა ერთდროულად გამოჩნდეს ყველა შეცდომა, და გაგზავნა წყდება.
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    // getRawValue აბრუნებს ფორმის მნიშვნელობებს ტიპიზებული სახით.
    // პაროლი შეგნებულად არ გამოდის შედეგში.
    const { fullName, email, age } = this.form.getRawValue();
    this.result = { fullName, email, age };
  }
}
