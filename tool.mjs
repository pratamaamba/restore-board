import { readFileSync } from 'node:fs';

export function validate(checks) {
  if (!Array.isArray(checks)) throw new TypeError('Expected checks');
  return checks.map(item => {
    if (!item.label || !['pass','hold','skip'].includes(item.result)) throw new Error('Invalid checklist item');
    return { label: String(item.label), result: item.result, note: String(item.note || '') };
  });
}

