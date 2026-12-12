import { Component, OnInit } from '@angular/core';
import { CrudService } from '../../service/crud.service';
import { Census } from '../../service/Census';
@Component({ selector: 'app-census-list', templateUrl: './census-list.component.html' })
export class CensusListComponent implements OnInit {
  records: Census[] = [];
  error = '';
  loading = true;
  constructor(private crud: CrudService) { }
  ngOnInit(): void { this.loadRecords(); }
  loadRecords(): void {
    this.crud.GetRecords().subscribe({
      next: records => { this.records = records; this.loading = false; },
      error: () => { this.error = 'Could not load census records.'; this.loading = false; }
    });
  }
  deleteRecord(id: string | undefined): void {
    if (!id || !confirm('Delete this census record?')) return;
    this.error = '';
    this.crud.DeleteRecord(id).subscribe({
      next: () => this.loadRecords(),
      error: () => this.error = 'Could not delete census record.'
    });
  }
}
