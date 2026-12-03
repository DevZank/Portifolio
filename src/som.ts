// Um único áudio para o site todo
const som = new Audio("/sound1.mp3");

export function tocarSom() {
  som.currentTime = 0;        // volta pro início, para tocar mesmo se apertar rápido
  som.volume = 1;
  som.play().catch(() => {}); // ignora o erro se o navegador bloquear o áudio
}
