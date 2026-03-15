import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const Details: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const signatureCanvasRef = useRef<HTMLCanvasElement>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [cameraReady, setCameraReady] = useState(false);

  useEffect(() => {
    const startCamera = async () => {
      try {
        // Check if media devices are supported
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          throw new Error('Camera not supported in this browser');
        }

        // Request camera permission with specific constraints
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            width: { ideal: 640 },
            height: { ideal: 480 },
            facingMode: 'user' // Use front camera if available
          }
        });

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.onloadedmetadata = () => {
            videoRef.current?.play().then(() => {
              setCameraReady(true);
              setCameraError(null);
            }).catch((playError) => {
              console.error('Error playing video:', playError);
              setCameraError('Failed to start video playback');
            });
          };
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        let errorMessage = 'Unable to access camera';

        if (error instanceof Error) {
          if (error.name === 'NotAllowedError') {
            errorMessage = 'Camera permission denied. Please allow camera access and refresh the page.';
          } else if (error.name === 'NotFoundError') {
            errorMessage = 'No camera found on this device.';
          } else if (error.name === 'NotReadableError') {
            errorMessage = 'Camera is already in use by another application.';
          } else {
            errorMessage = error.message;
          }
        }

        setCameraError(errorMessage);
      }
    };

    startCamera();

    // Cleanup function
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const capturePhoto = () => {
    if (!cameraReady) {
      alert('Camera is not ready yet. Please wait for the video to load.');
      return;
    }

    if (!videoRef.current || !canvasRef.current) {
      alert('Camera components not initialized');
      return;
    }

    const video = videoRef.current;
    const canvas = canvasRef.current;

    // Check if video has valid dimensions
    if (video.videoWidth === 0 || video.videoHeight === 0) {
      alert('Video stream not ready. Please try again.');
      return;
    }

    try {
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        alert('Canvas context not available');
        return;
      }

      // Set canvas dimensions to match video
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      // Draw the current video frame to canvas
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      // Convert to data URL
      const dataUrl = canvas.toDataURL('image/png');
      setPhoto(dataUrl);

      console.log('Photo captured successfully');
    } catch (error) {
      console.error('Error capturing photo:', error);
      alert('Failed to capture photo. Please try again.');
    }
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    const canvas = signatureCanvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.beginPath();
        ctx.moveTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
      }
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = signatureCanvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
        ctx.stroke();
      }
    }
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const mergeImages = () => {
    if (!photo || !signatureCanvasRef.current) return;
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const img = new Image();
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        ctx.drawImage(signatureCanvasRef.current!, 0, 0);
        const merged = canvas.toDataURL('image/png');
        navigate('/analytics', { state: { image: merged } });
      };
      img.src = photo;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Employee Verification</h1>
        <p className="text-gray-600">Capture photo and signature for employee ID: {id}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Camera Section */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <span className="text-2xl mr-2">📷</span>
            Photo Capture
          </h2>

          <div className="space-y-4">
            <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden relative">
              {cameraError ? (
                <div className="w-full h-full flex items-center justify-center flex-col text-center p-4">
                  <span className="text-4xl mb-4">❌</span>
                  <p className="text-red-600 font-medium mb-2">Camera Error</p>
                  <p className="text-sm text-gray-600">{cameraError}</p>
                  <button
                    onClick={() => window.location.reload()}
                    className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    Retry
                  </button>
                </div>
              ) : (
                <>
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                    style={{ transform: 'scaleX(-1)' }} // Mirror effect
                  ></video>
                  {!cameraReady && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                      <div className="text-white text-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-2"></div>
                        <p>Loading camera...</p>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            <button
              onClick={capturePhoto}
              disabled={!cameraReady || !!cameraError}
              className="button-primary w-full py-3 px-4 text-white font-medium rounded-lg flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="text-xl mr-2">📸</span>
              {cameraReady ? 'Capture Photo' : 'Initializing Camera...'}
            </button>

            {!cameraError && (
              <div className="text-xs text-gray-500 text-center">
                Make sure to allow camera permissions when prompted
              </div>
            )}
          </div>

          {photo && (
            <div className="mt-6">
              <h3 className="text-lg font-medium text-gray-900 mb-3">Captured Photo</h3>
              <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                <img src={photo} alt="Captured" className="w-full h-full object-cover" />
              </div>
            </div>
          )}
        </div>

        {/* Signature Section */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <span className="text-2xl mr-2">✍️</span>
            Digital Signature
          </h2>

          <div className="space-y-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-3">
                Please sign your name directly on the canvas below using your mouse or touch device.
              </p>
              <canvas
                ref={signatureCanvasRef}
                width={400}
                height={200}
                className="canvas-signature w-full border-2 border-dashed border-gray-300 rounded-lg"
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
              ></canvas>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => {
                  const canvas = signatureCanvasRef.current;
                  if (canvas) {
                    const ctx = canvas.getContext('2d');
                    if (ctx) {
                      ctx.clearRect(0, 0, canvas.width, canvas.height);
                    }
                  }
                }}
                className="flex-1 py-2 px-4 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors duration-300"
              >
                Clear
              </button>

              <button
                onClick={mergeImages}
                disabled={!photo}
                className="flex-1 button-secondary py-2 px-4 text-white font-medium rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="text-lg mr-1">🔗</span>
                Merge & Proceed
              </button>
            </div>
          </div>
        </div>
      </div>

      <canvas ref={canvasRef} style={{ display: 'none' }}></canvas>
    </div>
  );
};

export default Details;