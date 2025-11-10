import son from './Audios/audio.mp3';

function LecteurAudio() {
  return <audio controls src={son}></audio>;
}

export default LecteurAudio;