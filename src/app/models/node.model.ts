export interface NodeData {
  id: number;
  name: string;
  isFolder: boolean;
  children: NodeData[];
}
