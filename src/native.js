import { Capacitor } from '@capacitor/core';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { BiometricAuth } from '@aparajita/capacitor-biometric-auth';
import { SpeechRecognition } from '@capacitor-community/speech-recognition';
import { TextToSpeech } from '@capacitor-community/text-to-speech';

const toBase64 = (d) => new Promise((ok, no) => {
  const r = new FileReader();
  r.onload = () => ok(String(r.result).split(',')[1]);
  r.onerror = no;
  r.readAsDataURL(d instanceof Blob ? d : new Blob([d]));
});

// Solo se define dentro de la app instalada; en el navegador la app usa sus alternativas web.
if (Capacitor.isNativePlatform()) {
  window.Native = {
    bio: BiometricAuth,
    sr: SpeechRecognition,
    tts: TextToSpeech,
    async save(name, data) {
      const f = await Filesystem.writeFile({ path: name, data: await toBase64(data), directory: Directory.Cache });
      await Share.share({ title: name, files: [f.uri], dialogTitle: 'Guardar o compartir reporte' });
    },
  };
}
