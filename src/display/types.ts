export interface TreeNode {
  key: string;
  label: string;
  expanded?: boolean;
  children?: TreeNode[];
}
