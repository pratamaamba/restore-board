import { readFileSync } from 'node:fs';

export function validate(checks) {
  if (!Array.isArray(checks)) throw new TypeError('Expected checks');
  return checks.map(item => {
    if (!item.label || !['pass','hold','skip'].includes(item.result)) throw new Error('Invalid checklist item');
    return { label: String(item.label), result: item.result, note: String(item.note || '') };
  });
}

export function report(checks) {
  const items = validate(checks);
  return { total: items.length, passed: items.filter(x=>x.result==='pass').length,
    unresolved: items.filter(x=>x.result==='hold').map(x=>x.label), skipped: items.filter(x=>x.result==='skip').map(x=>x.label) };
}

