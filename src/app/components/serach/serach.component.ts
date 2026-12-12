import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { debounceTime, distinctUntilChanged, map } from 'rxjs';

@Component({
  selector: 'app-serach',
  templateUrl: './serach.component.html',
  styleUrls: ['./serach.component.scss'],
})
export class SerachComponent implements OnInit {
  searchForm = new FormGroup({
    searchText: new FormControl('', { nonNullable: true }),
  });

  constructor() {
    this.getSearch();
  }

  ngOnInit(): void {}

  getSearch() {
    this.searchForm.controls.searchText.valueChanges
      .pipe(
        map((val) => val.trim()),
        debounceTime(300),
        distinctUntilChanged(),
      )
      .subscribe((searchText) => {
        console.log(searchText);
      });
  }
}
