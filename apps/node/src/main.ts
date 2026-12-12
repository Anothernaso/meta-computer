import { MetaHardware } from '@meta-computer/core';
import { DefaultMetaKernelFactory } from '@meta-computer/default-kernel';
import { NodeWorkerFactory } from '@meta-computer/node-worker';


const hardware = new MetaHardware(new NodeWorkerFactory());
const kernelFactory = new DefaultMetaKernelFactory()

hardware.getBootManager().boot(kernelFactory)

console.log('MetaHardware instance created:', hardware);
