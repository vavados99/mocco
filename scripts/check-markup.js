#!/usr/bin/env node
// Asserts retail / wholesale ratio in [1.30, 1.40] for every variant.
const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '..', 'data', 'catalog.json');
const j = JSON.parse(fs.readFileSync(file, 'utf8'));
let count = 0;
for (const p of j.products) {
  for (const v of p.variants) {
    const ratio = v.suggested_retail_uah / v.price_uah;
    if (ratio < 1.30 || ratio > 1.40) {
      throw new Error(`Markup violation: ${p.id}/${v.id} wholesale=${v.price_uah} retail=${v.suggested_retail_uah} ratio=${ratio.toFixed(3)}`);
    }
    count++;
  }
}
console.log(`[check-markup] OK: ${count} variants in [1.30, 1.40] markup range.`);
