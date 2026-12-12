import { Component, OnInit } from '@angular/core';
import { file_structure } from '../../../models/file-structue.model';
import { NodeData } from '../../../models/node.model';
@Component({
  selector: 'app-file-folder',
  templateUrl: './file-folder.component.html',
  styleUrls: ['./file-folder.component.scss'],
})
export class FileFolderComponent implements OnInit {
  folder: NodeData[] = file_structure;
  constructor() {}

  ngOnInit(): void {}
  update(node: any) {
    this.folder.map((data) => {
      if (data.id == node.id) {
        data = { ...data, children: [...node.children] };
      }
    });
    console.log(this.folder);
  }
}
