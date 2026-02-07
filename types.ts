
export enum TaskStatus {
  IDLE = 'IDLE',
  RUNNING = 'RUNNING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED'
}

export interface ScraperConfig {
  id: string;
  name: string;
  targetUrl: string;
  paginationSelector: string;
  selectors: {
    title: string;
    price: string;
    description: string;
    date: string;
    link: string;
  };
  requestInterval: number;
  maxPages: number;
}

export interface ScrapedData {
  id: string;
  configId: string;
  title: string;
  price: string;
  description: string;
  date: string;
  link: string;
  scrapedAt: string;
  status: 'CLEAN' | 'DIRTY';
}

export interface LogEntry {
  id: string;
  timestamp: string;
  level: 'INFO' | 'WARN' | 'ERROR';
  message: string;
  taskId?: string;
}

export interface SystemStats {
  totalScraped: number;
  activePipelines: number;
  successRate: number;
  dbStorageSize: string;
}
