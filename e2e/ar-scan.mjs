// Lists visible English phrases on Arabic pages (3+ consecutive Latin words, brand/tech terms excepted).
import { chromium } from '@playwright/test';
const routes = process.argv.slice(2);
const ALLOW = /^(FusionEco|CAFM|BMS|IoT|HVAC|AHU|AHUs|CCTV|NVR|DVR|UPS|SLA|SLAs|QR|AI|PPM|COBie|BIM|IFC|BACnet|Modbus|KNX|MQTT|API|OPC-UA|LoRaWAN|WiFi|ONVIF|LEED|Estidama|WELL|CO₂|CO2|CSRD|ESRS|NORA|Flow|FU|OCR|AMC|ISO|AED|PTW|C2O|FM|DT|MEP|KPIs|ROI|NEOM|Hikvision|Dahua|Axis|Asset|360|Excel|CSV|Fusion|Eco|AI|Technologies|by|@agent|PM|RFQ|PO|kWh|SIRA|VAT|KSA|UAE|GCC|E-Invoicing|Scope|1,|2|3|A|B|ppm)$/;
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage();
for (const r of routes) {
    await p.goto('http://localhost:3457' + r, { waitUntil: 'domcontentloaded' });
    const texts = await p.evaluate(() => {
        const out = [];
        const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        while (w.nextNode()) {
            const n = w.currentNode; const el = n.parentElement;
            if (!el || el.closest('script,style,svg,[aria-hidden="true"]')) continue;
            const t = n.textContent.trim(); if (t) out.push(t);
        }
        document.querySelectorAll('[alt],[aria-label],[placeholder]').forEach((e) => ['alt', 'aria-label', 'placeholder'].forEach((a) => e.getAttribute(a) && out.push(e.getAttribute(a))));
        return out;
    });
    const bad = new Set();
    for (const t of texts) {
        const words = t.split(/\s+/);
        let run = [];
        for (const w of words) {
            const clean = w.replace(/[.,:;!?()«»"“”·—–\-/]+$/g, '').replace(/^[("“]+/, '');
            if (/^[A-Za-z][A-Za-z'’&-]*$/.test(clean) && !ALLOW.test(clean)) run.push(clean); else { if (run.length >= 3) bad.add(t.slice(0, 90)); run = []; }
        }
        if (run.length >= 3) bad.add(t.slice(0, 90));
    }
    if (bad.size) console.log(`\n${r} (${bad.size})\n  ` + [...bad].slice(0, 12).join('\n  '));
}
await b.close();
