export interface NextDropItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  status: 'test' | 'seasonal' | 'preorder';
  imageSrc?: string | null;
}

// Empty by default - section returns null per A3
export const nextDrop: NextDropItem[] = [];
