const STORAGE_PREFIX = 'bitd-manager';

export interface WithId {
  id: string;
}

export class Storage<T extends WithId> {
  private key: string;

  constructor(storageKey: string) {
    this.key = `${STORAGE_PREFIX}:${storageKey}`;
  }

  getAll(): T[] {
    try {
      const data = localStorage.getItem(this.key);
      return data ? JSON.parse(data) : [];
    } catch {
      console.error(`Failed to parse ${this.key} from localStorage`);
      return [];
    }
  }

  getById(id: string): T | undefined {
    const items = this.getAll();
    return items.find((item) => item.id === id);
  }

  save(items: T[]): void {
    try {
      localStorage.setItem(this.key, JSON.stringify(items));
    } catch (e) {
      console.error(`Failed to save ${this.key} to localStorage`, e);
    }
  }

  add(item: T): void {
    const items = this.getAll();
    items.push(item);
    this.save(items);
  }

  update(id: string, updates: Partial<T>): T | undefined {
    const items = this.getAll();
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) return undefined;

    items[index] = { ...items[index], ...updates } as T;
    this.save(items);
    return items[index];
  }

  delete(id: string): boolean {
    const items = this.getAll();
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) return false;

    items.splice(index, 1);
    this.save(items);
    return true;
  }

  clear(): void {
    localStorage.removeItem(this.key);
  }
}

export function exportToJSON<T>(data: T | T[]): string {
  return JSON.stringify(data, null, 2);
}

export function downloadJSON(data: string, filename: string): void {
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function parseJSON<T>(json: string): {
  success: boolean;
  data?: T;
  error?: string;
} {
  try {
    const data = JSON.parse(json);
    return { success: true, data };
  } catch {
    return { success: false, error: 'Invalid JSON format' };
  }
}
