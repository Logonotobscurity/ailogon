
"use client";

import { useEffect, useRef, useState, useCallback } from 'react';
import { useStore } from './use-store';

export const useStt = () => {
  const { isSttActive, setSttTranscript, addSystemMessage, toggleStt } = useStore(s => ({
    isSttActive: s.isSttActive,
    setSttTranscript: s.setSttTranscript,
    addSystemMessage: s.addSystemMessage,
    toggleStt: s.toggleStt,
  }));

  const [isSupported, setIsSupported] = useState(false);
  const [analyserNode, setAnalyserNode] = useState<AnalyserNode | null>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const sourceNodeRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const isStoppingRef = useRef(false);

  const stopListening = useCallback(() => {
    if (isStoppingRef.current) return;
    isStoppingRef.current = true;

    if (recognitionRef.current) {
      recognitionRef.current.onresult = null;
      recognitionRef.current.onerror = null;
      recognitionRef.current.onend = null;
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (sourceNodeRef.current) {
        sourceNodeRef.current.disconnect();
        sourceNodeRef.current = null;
    }
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close().then(() => {
            audioContextRef.current = null;
        });
    }
    setAnalyserNode(null);
    setTimeout(() => { isStoppingRef.current = false }, 250);
  }, []);

  const startListening = useCallback(async () => {
    if (!isSupported || recognitionRef.current) {
      if (!isSupported) addSystemMessage("Speech Recognition is not supported in this browser.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      audioContextRef.current = audioContext;

      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 256;
      setAnalyserNode(analyser);

      const sourceNode = audioContext.createMediaStreamSource(stream);
      sourceNodeRef.current = sourceNode;
      sourceNode.connect(analyser);
      
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event) => {
        if (useStore.getState().isSpeaking) return;
        let interimTranscript = '';
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }
        if (finalTranscript.trim()) {
          setSttTranscript(finalTranscript.trim(), true);
        } else if (interimTranscript.trim()) {
          setSttTranscript(interimTranscript.trim(), false);
        }
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error', event.error);
        if (event.error !== 'aborted' && event.error !== 'no-speech') {
            addSystemMessage(`STT Error: ${event.error}. Mic will be turned off.`);
            if (useStore.getState().isSttActive) {
                toggleStt();
            }
        }
      };
      
      recognition.onend = () => {
        if (useStore.getState().isSttActive && recognitionRef.current) {
            try {
                recognition.start();
            } catch(e) {
                // Already started
            }
        }
      };

      recognition.start();
      recognitionRef.current = recognition;

    } catch (err) {
      console.error('Error starting STT:', err);
      addSystemMessage("Could not access microphone. Please check permissions.");
       if (useStore.getState().isSttActive) {
          toggleStt();
       }
    }
  }, [addSystemMessage, setSttTranscript, isSupported, toggleStt]);


  useEffect(() => {
    setIsSupported(typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window));
  }, []);

  useEffect(() => {
    if (isSttActive) {
      startListening();
    } else {
      stopListening();
    }

    return () => {
        stopListening();
    };
  }, [isSttActive, startListening, stopListening]);

  return { isSupported, analyserNode };
};
