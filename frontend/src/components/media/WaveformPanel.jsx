import { useState, useEffect, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

export const WaveformPanel = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  // Generate random waveform data
  const generateWaveform = () => {
    const bars = 60;
    const data = [];
    for (let i = 0; i < bars; i++) {
      data.push(Math.random() * 100 + 20);
    }
    return data;
  };

  const [waveformData] = useState(generateWaveform());

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    const drawWaveform = () => {
      ctx.clearRect(0, 0, width, height);

      const barWidth = width / waveformData.length;
      const centerY = height / 2;

      waveformData.forEach((value, index) => {
        const x = index * barWidth;
        const barHeight = (value / 100) * (height / 2);

        // Determine color based on progress
        const progressIndex = (progress / 100) * waveformData.length;
        const isPlayed = index < progressIndex;
        ctx.fillStyle = isPlayed ? '#FFD700' : '#FFFFFF';

        // Draw vertical bars (like audio waveform)
        ctx.fillRect(x, centerY - barHeight / 2, barWidth - 2, barHeight);
      });

      // Draw progress indicator
      const progressX = (progress / 100) * width;
      ctx.fillStyle = '#FFD700';
      ctx.fillRect(progressX - 2, 0, 4, height);
    };

    drawWaveform();

    if (isPlaying) {
      animationRef.current = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 0.5;
        });
      }, 50);
    } else {
      if (animationRef.current) {
        clearInterval(animationRef.current);
      }
    }

    return () => {
      if (animationRef.current) {
        clearInterval(animationRef.current);
      }
    };
  }, [waveformData, progress, isPlaying]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleCanvasClick = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const newProgress = (x / canvas.width) * 100;
    setProgress(newProgress);
  };

  return (
    <Card className="p-8 bg-background border-primary/20">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-2xl font-bold">AI Voice Demo</h3>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">
              {Math.floor(progress)}%
            </span>
          </div>
        </div>

        <div className="relative">
          <canvas
            ref={canvasRef}
            width={800}
            height={200}
            className="w-full h-48 cursor-pointer rounded-lg bg-black/50"
            onClick={handleCanvasClick}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              onClick={handlePlayPause}
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 w-12 h-12 rounded-full p-0"
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
            </Button>

            <Button
              onClick={() => setIsMuted(!isMuted)}
              variant="ghost"
              size="icon"
              className="text-foreground hover:text-primary"
            >
              {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </Button>
          </div>

          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <span>00:{Math.floor((progress / 100) * 60).toString().padStart(2, '0')}</span>
            <span>/</span>
            <span>01:00</span>
          </div>
        </div>
      </div>
    </Card>
  );
};
