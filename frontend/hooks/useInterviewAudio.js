import { useCallback, useEffect, useRef, useState } from 'react';
import { request } from '../api/client.js';

export default function useInterviewAudio(language) {
  const [listening, setListening] = useState(false);
  const recorderRef = useRef(null);
  const chunksRef = useRef([]);
  const discard = useCallback(() => {
    const recorder = recorderRef.current;
    if (recorder?.state === 'recording') {
      recorder.ondataavailable = null;
      recorder.onstop = () => recorder.stream.getTracks().forEach(track => track.stop());
      recorder.stop();
    }
    chunksRef.current = [];
    setListening(false);
  }, []);
  useEffect(() => () => discard(), [discard]);
  const toggleRecording = useCallback(async ({ onTranscript, onBusy, onError }) => {
    if (listening) { if (recorderRef.current?.state === 'recording') recorderRef.current.stop(); setListening(false); return; }
    onError('');
    try {
      if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) throw new Error('This browser does not support microphone recording. You can type your answer instead.');
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = event => { if (event.data?.size) chunksRef.current.push(event.data); };
      recorder.onerror = () => { stream.getTracks().forEach(track => track.stop()); setListening(false); onError('Recording failed. You can type your answer instead.'); };
      recorder.onstop = async () => {
        stream.getTracks().forEach(track => track.stop()); setListening(false);
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' }); chunksRef.current = [];
        if (!blob.size) { onError('No audio was captured. Check your microphone and try again.'); return; }
        const ext = blob.type.includes('ogg') ? 'ogg' : blob.type.includes('mp4') ? 'm4a' : blob.type.includes('wav') ? 'wav' : 'webm';
        const form = new FormData(); form.append('audio', blob, `interview-answer.${ext}`); form.append('language', language); onBusy(true);
        try { const data = await request('/interview/transcribe', { method: 'POST', body: form }); onTranscript(data.transcript); }
        catch (error) { onError(error.message); } finally { onBusy(false); }
      };
      recorderRef.current = recorder; recorder.start(); setListening(true);
    } catch (error) { setListening(false); onError(error.name === 'NotAllowedError' ? 'Allow microphone access in your browser, then try again.' : error.message || 'Could not access the microphone. You can type your answer instead.'); }
  }, [language, listening]);
  return { listening, toggleRecording, discard };
}
