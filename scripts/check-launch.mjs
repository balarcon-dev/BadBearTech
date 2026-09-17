import {readFileSync,existsSync} from 'node:fs';
const {business,products}=JSON.parse(readFileSync('src/data/store.json','utf8'));
const issues=[];
if(!/^[1-9]\d{7,14}$/.test(business.whatsappNumber))issues.push('Configurar whatsappNumber en formato internacional, sin + ni espacios.');
for(const p of products){if(!p.images.length)issues.push(`${p.name}: falta fotografía del producto.`);for(const image of p.images){if(!existsSync('public'+image.src))issues.push(`${p.name}: no existe ${image.src}`)}}
if(issues.length){console.error('Pendientes para lanzamiento:\n'+issues.map(s=>'• '+s).join('\n'));process.exitCode=1}else console.log('Contacto e imágenes presentes. Confirmar precios, stock y condiciones antes del lanzamiento.');
