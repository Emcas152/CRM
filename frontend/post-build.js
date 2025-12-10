#!/usr/bin/env node
/**
 * Script Post-Build
 * Copia index.html a la raíz del dist para servidores que no reconocen index.csr.html
 */

const fs = require('fs');
const path = require('path');

const distPath = path.join(__dirname, 'dist', 'frontend');
const browserPath = path.join(distPath, 'browser');
const sourceFile = path.join(browserPath, 'index.csr.html');
const targetFile = path.join(distPath, 'index.html');

console.log('📦 Post-Build: Creando index.html en la raíz...');

try {
  // Verificar que el archivo fuente existe
  if (!fs.existsSync(sourceFile)) {
    console.error('❌ Error: No se encontró', sourceFile);
    process.exit(1);
  }

  // Leer el contenido del archivo
  let content = fs.readFileSync(sourceFile, 'utf8');

  // Actualizar rutas para apuntar a la carpeta browser
  content = content
    .replace(/href="favicon\.ico"/g, 'href="browser/favicon.ico"')
    .replace(/href="styles-/g, 'href="browser/styles-')
    .replace(/href="chunk-/g, 'href="browser/chunk-')
    .replace(/src="chunk-/g, 'src="browser/chunk-')
    .replace(/src="main-/g, 'src="browser/main-')
    .replace(/href="polyfills-/g, 'href="browser/polyfills-')
    .replace(/<base href="\/">/g, '<base href="/frontend/">');

  // Escribir el archivo
  fs.writeFileSync(targetFile, content, 'utf8');

  console.log('✅ index.html creado exitosamente en:', targetFile);
  console.log('');
  console.log('📂 Estructura del dist:');
  console.log('  frontend/dist/frontend/');
  console.log('  ├── index.html          ← Punto de entrada principal');
  console.log('  ├── browser/');
  console.log('  │   ├── index.csr.html  ← Original de Angular');
  console.log('  │   ├── assets/');
  console.log('  │   └── *.js, *.css');
  console.log('  └── server/');
  console.log('');

} catch (error) {
  console.error('❌ Error al crear index.html:', error.message);
  process.exit(1);
}
