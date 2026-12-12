import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { NodeData } from '../../../../models/node.model';

@Component({
  selector: 'app-folder-create',
  templateUrl: './folder-create.component.html',
  styleUrls: ['./folder-create.component.scss'],
})
export class FolderCreateComponent implements OnInit {
  @Input() nodeData: NodeData[] = [];
  expandedIds = new Set();
  @Output() updateData = new EventEmitter();
  constructor() {}

  ngOnInit(): void {
    console.log(this.nodeData);
  }

  onSelectedFolder(node: any): void {
    if (!node.children || node.children.length === 0) {
      return; // Ignore clicks on leaf files
    }

    if (this.expandedIds.has(node.id)) {
      this.expandedIds.delete(node.id); // Collapse if already open
    } else {
      this.expandedIds.add(node.id); // Expand while keeping others open
    }
    console.log(this.expandedIds);
  }

  isExpanded(id: string | number): boolean {
    return this.expandedIds.has(id);
  }
  addFolder(node: NodeData) {
    const newFolder: NodeData = {
      id: Date.now(),
      name: 'New Folder',
      isFolder: true,
      children: [],
    };
    this.nodeData.map((nd: NodeData) => {
      if (node.id == nd.id) {
        node.children.push(newFolder);
      }
    });
    this.update(node);
  }
  deleteFolder(node: NodeData) {
    const index = this.nodeData.findIndex((item) => item.id === node.id);
    this.nodeData.splice(index, 1);
    this.update(node);
  }
  update(node: NodeData) {
    this.updateData.emit(node);
  }
}
