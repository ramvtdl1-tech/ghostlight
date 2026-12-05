import test from 'node:test';
import assert from 'node:assert/strict';
import {makeCall} from '../static/src/bridge-call.js';
test('bridge timeout releases waiting caller and ignores a late response',async()=>{
 let finish;const call=makeCall(()=>new Promise(resolve=>{finish=resolve;}),10);
 await assert.rejects(call('inspect'),/did not respond in time/);
 finish({ok:true,data:'late'});
});
test('uncertain write timeout warns against repeating side effects',async()=>{
 await assert.rejects(makeCall(()=>new Promise(()=>{}),10)('createFollowup'),/Do not repeat it/);
});
test('successful responses and errors preserve resolver semantics',async()=>{
 assert.equal(await makeCall(async()=>({ok:true,data:42}))('inspect'),42);
 await assert.rejects(makeCall(async()=>({ok:false,error:'Access denied'}))('inspect'),/Access denied/);
});
