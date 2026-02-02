/**
 * Basic category model.
 */
export interface Category {
  id: number;
  name: string;
  description?: string | null;
  parentCategoryId?: number | null;
  displayOrder: number;
}

/**
 * Category tree node with children.
 */
export interface CategoryTree extends Category {
  children: CategoryTree[];
}

