import assert from 'node:assert/strict';
import { validate, report } from './tool.mjs';

assert.deepEqual(report([{label:'boot',result:'pass'},{label:'read-back',result:'hold'}]).unresolved,['read-back']);
assert.throws(()=>validate([{label:'bad',result:'done'}]));
