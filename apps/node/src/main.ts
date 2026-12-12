import { MetaHardware } from '@meta-computer/core';
import { NodeWorkerFactory } from '@meta-computer/node-worker';

const hardware = new MetaHardware(new NodeWorkerFactory());

console.log('MetaHardware instance created:', hardware);
