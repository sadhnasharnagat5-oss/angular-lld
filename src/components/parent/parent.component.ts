import { Component, OnInit } from '@angular/core';
import { UserService } from 'src/services/user.service';

@Component({
  selector: 'app-parent',
  templateUrl: './parent.component.html',
  styleUrls: ['./parent.component.scss'],
})
export class ParentComponent implements OnInit {
  postList: any = [];
  postObj: any = {};
  constructor(private uerService: UserService) {}

  ngOnInit(): void {
    this.getPostList();
  }
  onListClick(postId: any) {
    this.postObj.title = postId.title;
  }

  getPostList() {
    this.uerService.getList().subscribe({
      next: (response) => {
        this.postList = response;
        this.postObj = this.postList[0];
        console.log('Data received:', response);
      },
      error: (err) => {
        console.error('Request failed:', err);
      },
      complete: () => {
        console.log('Request completed'); // Optional
      },
    });
  }
}
