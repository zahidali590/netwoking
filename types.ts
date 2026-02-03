
export enum OSILayer {
  PHYSICAL = 1,
  DATA_LINK = 2,
  NETWORK = 3,
  TRANSPORT = 4,
  SESSION = 5,
  PRESENTATION = 6,
  APPLICATION = 7
}

export interface LayerInfo {
  layer: OSILayer;
  name: string;
  description: string;
  protocols: string[];
  unit: string;
  color: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export interface NetworkNode {
  id: string;
  type: 'client' | 'router' | 'server' | 'dns' | 'switch';
  x: number;
  y: number;
}

export interface NetworkLink {
  source: string;
  target: string;
}
