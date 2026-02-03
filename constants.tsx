
import { OSILayer, LayerInfo } from './types';

export const OSI_LAYERS_DATA: LayerInfo[] = [
  {
    layer: OSILayer.APPLICATION,
    name: 'Application',
    description: 'Human-computer interaction layer where applications access network services.',
    protocols: ['HTTP', 'FTP', 'DNS', 'SMTP'],
    unit: 'Data',
    color: 'bg-rose-500'
  },
  {
    layer: OSILayer.PRESENTATION,
    name: 'Presentation',
    description: 'Ensures that data is in a usable format and is where data encryption occurs.',
    protocols: ['SSL', 'SSH', 'JPEG', 'GIF'],
    unit: 'Data',
    color: 'bg-orange-500'
  },
  {
    layer: OSILayer.SESSION,
    name: 'Session',
    description: 'Maintains connections and is responsible for controlling ports and sessions.',
    protocols: ['NetBIOS', 'RPC', 'PAP'],
    unit: 'Data',
    color: 'bg-amber-500'
  },
  {
    layer: OSILayer.TRANSPORT,
    name: 'Transport',
    description: 'Transmits data using transmission protocols including TCP and UDP.',
    protocols: ['TCP', 'UDP'],
    unit: 'Segments',
    color: 'bg-emerald-500'
  },
  {
    layer: OSILayer.NETWORK,
    name: 'Network',
    description: 'Decides which physical path the data will take.',
    protocols: ['IP', 'ICMP', 'IPsec'],
    unit: 'Packets',
    color: 'bg-cyan-500'
  },
  {
    layer: OSILayer.DATA_LINK,
    name: 'Data Link',
    description: 'Defines the format of data on the network.',
    protocols: ['Ethernet', 'PPP', 'Switch'],
    unit: 'Frames',
    color: 'bg-blue-500'
  },
  {
    layer: OSILayer.PHYSICAL,
    name: 'Physical',
    description: 'Transmits raw bit stream over the physical medium.',
    protocols: ['USB', 'Ethernet Cable', 'WiFi'],
    unit: 'Bits',
    color: 'bg-indigo-500'
  }
];
