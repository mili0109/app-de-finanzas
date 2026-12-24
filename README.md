# Bolsillo — finanzas personales (Android)

App de finanzas hecha con Capacitor. Una etiqueta de Git genera el APK y lo publica como release.

## Subir a GitHub y obtener el APK
1. Crea un repositorio vacío en GitHub y sube todo este proyecto.
2. En la pestaña **Actions** elige "Compilar APK" y pulsa **Run workflow** (el APK queda como artefacto), o crea una etiqueta:
   `git tag v1.0.0 && git push origin v1.0.0`
   Se crea una **release** con `Bolsillo.apk` para descargar.
3. En el celular: descarga el APK y permite "instalar apps desconocidas".

## Firma (recomendado para poder actualizar la app)
Sin llave, el APK sale firmado con la llave de depuración: instala bien, pero una versión firmada después no se podrá instalar encima.
Para firmar, crea la llave una vez y guárdala bien (si la pierdes, no podrás actualizar):
`keytool -genkeypair -v -keystore bolsillo.jks -alias bolsillo -keyalg RSA -keysize 2048 -validity 10000`
En GitHub, Settings > Secrets and variables > Actions, agrega: `KEYSTORE_BASE64` (salida de `base64 -w0 bolsillo.jks`), `KEYSTORE_PASSWORD`, `KEY_PASSWORD`, `KEY_ALIAS`.

## Desarrollo local
`npm install` · `npm run dev` (navegador) · `npm run sync` y abrir `android/` con Android Studio.
Ícono propio: pon `assets/icon-only.png` (1024×1024) y ejecuta `npx capacitor-assets generate --android`.

## Notas
- Datos y contraseñas se guardan solo en el teléfono (sin servidor). La huella es un candado local.
- Excel: se genera y se comparte con el menú de Android (Guardar en Archivos, Drive, WhatsApp...).
- El dictado por voz usa el reconocimiento de Google del teléfono y necesita internet.
