
"use client";

import { useEffect, useRef, useState } from "react";
import { useStore } from "@/hooks/use-store";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cpu, Eye, Camera, Monitor, AlertTriangle } from "lucide-react";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";

export function ScreenShareView() {
  const {
    mediaStream,
    screenShareStatus,
    analyzeScreenFrame,
    videoSource
  } = useStore((s) => ({
    mediaStream: s.mediaStream,
    screenShareStatus: s.screenShareStatus,
    analyzeScreenFrame: s.analyzeScreenFrame,
    videoSource: s.videoSource,
  }));
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const intervalRef = useRef<NodeJS.Timeout>();
  const [hasPermission, setHasPermission] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    // A side effect to check for camera permission when webcam is selected but stream is not available
    const checkCameraPermission = async () => {
      if (videoSource === 'webcam' && !mediaStream) {
        try {
          // We ask for the stream just to check for permission. The real stream is managed by the store.
          const tempStream = await navigator.mediaDevices.getUserMedia({ video: true });
          setHasPermission(true);
          // Stop the temporary stream immediately.
          tempStream.getTracks().forEach(track => track.stop());
        } catch (error) {
          console.error("Camera permission error:", error);
          setHasPermission(false);
        }
      } else {
        // If source is not webcam, or if we already have a stream, we assume permission is granted or not needed.
        setHasPermission(true);
      }
    };

    checkCameraPermission();
  }, [videoSource, mediaStream]);

  useEffect(() => {
    if (videoRef.current && mediaStream) {
      videoRef.current.srcObject = mediaStream;
      setHasPermission(true); // If we have a stream, we have permission.
    } else if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, [mediaStream]);

  useEffect(() => {
    if (screenShareStatus === "capturing" && videoSource !== 'none') {
      const canvas = canvasRef.current;
      if (!canvas) return;

      intervalRef.current = setInterval(() => {
        if (videoRef.current && canvasRef.current) {
          const video = videoRef.current;
          // Ensure video is playing and has dimensions before trying to capture
          if (video.readyState >= 3 && video.videoWidth > 0 && video.videoHeight > 0) {
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const ctx = canvas.getContext("2d");
            if (ctx) {
              ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
              const dataUri = canvas.toDataURL("image/jpeg");
              analyzeScreenFrame(dataUri);
            }
          }
        }
      }, 5000); // Increased interval to reduce load
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [screenShareStatus, analyzeScreenFrame, videoSource]);

  const getStatusIcon = () => {
    switch(screenShareStatus) {
        case 'analyzing':
            return <Cpu className="h-4 w-4 mr-2 animate-pulse" />;
        case 'error':
            return <AlertTriangle className="h-4 w-4 mr-2" />;
        default:
            return videoSource === 'webcam' ? <Camera className="h-4 w-4 mr-2" /> : <Eye className="h-4 w-4 mr-2" />;
    }
  }

  const getStatusText = () => {
    switch(screenShareStatus) {
        case 'analyzing':
            return "Analyzing...";
        case 'error':
            return "Error";
        default:
             return videoSource === 'webcam' ? "Webcam Active" : "Vision Active";
    }
  }

  const showVideo = !!mediaStream;
  const showPermissionError = videoSource === 'webcam' && !hasPermission;

  return (
    <Card className="h-full w-full relative overflow-hidden flex items-center justify-center bg-black">
      <video
        ref={videoRef} // Adjusted for potential aspect ratio on smaller screens
        autoPlay
        playsInline
        muted
        className="max-h-full max-w-full object-contain"
        style={{ display: showVideo ? 'block' : 'none' }}
      />

      {!showVideo && !showPermissionError && (
        <div className="text-center text-muted-foreground p-4 md:p-8 flex flex-col items-center">
            <Monitor className="h-16 w-16 mx-auto mb-4" />
            <p className="font-semibold">Video Feed Off</p>
            <p className="text-sm">Select a video source to begin.</p>
        </div>
      )}
      
      {showPermissionError && (
         <Alert variant="destructive" className="w-auto m-4 md:m-8">
            <AlertTriangle className="h-4 w-4"/>
            <AlertTitle>Camera Access Denied</AlertTitle>
            <AlertDescription>
              Please enable camera permissions in your browser settings to use this feature.
            </AlertDescription>
        </Alert>
      )}
     
      <canvas ref={canvasRef} className="hidden" />
      {videoSource !== 'none' && (
        <div className="absolute top-2 right-2 m-2 md:top-4 md:right-4 md:m-0">
            <Badge
            variant={
                screenShareStatus === "analyzing" ? "default" : 
                screenShareStatus === 'error' ? 'destructive' : 'secondary'
            }
            className="transition-all"
            >
            {getStatusIcon()}
            {getStatusText()}
            </Badge>
        </div>
      )}
    </Card>
  );
}
