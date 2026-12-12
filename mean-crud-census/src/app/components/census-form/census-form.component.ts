import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CrudService } from '../../service/crud.service';
@Component({ selector: 'app-census-form', templateUrl: './census-form.component.html' })
export class CensusFormComponent implements OnInit {
  form: FormGroup;
  id: string | null = null;
  error = '';
  loading = false;
  saving = false;
  constructor(fb: FormBuilder, private route: ActivatedRoute,
    private router: Router, private crud: CrudService) {
    this.form = fb.group({
      street: ['', Validators.required], city: ['', Validators.required],
      state: ['', Validators.required], zip: ['', [Validators.required, Validators.pattern(/^\d{5}(-\d{4})?$/)]],
      people: [null, [Validators.required, Validators.min(1), Validators.pattern(/^\d+$/)]],
      year: [null, [Validators.required, Validators.min(1), Validators.max(9999), Validators.pattern(/^\d+$/)]],
      censusTaker: ['', Validators.required]
    });
  }
  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) {
      this.loading = true;
      this.crud.GetRecord(this.id).subscribe({
        next: record => { this.form.patchValue(record); this.loading = false; },
        error: () => { this.error = 'Could not load census record.'; }
      });
    }
  }
  onSubmit(): void {
    if (this.form.invalid || this.loading || this.saving) return;
    this.saving = true;
    this.error = '';
    const request = this.id ? this.crud.UpdateRecord(this.id, this.form.value) : this.crud.AddRecord(this.form.value);
    request.subscribe({
      next: () => this.router.navigateByUrl('/census-list'),
      error: err => { this.error = err.error?.message || 'Could not save census record.'; this.saving = false; }
    });
  }
}
