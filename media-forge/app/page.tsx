'use client';

import { useState, useRef } from 'react';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';

export default function Home() {
  const [isConverting, setIsConverting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  // 1. Start the engine as null so the Node.js server doesn't crash
  const ffmpegRef = useRef<FFmpeg | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const convertToMp3 = async (file: File) => {
    setIsConverting(true);
    setProgress(0);
    setOutputUrl(null);
    setFileName(file.name);

    try {
      // 2. Only create the FFmpeg instance once we are safely triggered in the browser
      if (!ffmpegRef.current) {
        ffmpegRef.current = new FFmpeg();
        
        ffmpegRef.current.on('progress', ({ progress }) => {
          setProgress(Math.round(progress * 100));
        });

        const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd';
        await ffmpegRef.current.load({
          coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
          wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
        });
      }

      const ffmpeg = ffmpegRef.current;

      await ffmpeg.writeFile('input_file', await fetchFile(file));
      await ffmpeg.exec(['-i', 'input_file', 'output.mp3']);
      const data = await ffmpeg.readFile('output.mp3');

      // 3. Fixed the TypeScript red squiggly from your screenshot!
      const url = URL.createObjectURL(
        new Blob([data as Uint8Array], { type: 'audio/mpeg' })
      );
      
      setOutputUrl(url);
    } catch (error) {
      console.error("Conversion failed:", error);
      alert("Something went wrong during conversion!");
    } finally {
      setIsConverting(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) convertToMp3(file);
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50 flex flex-col items-center justify-center p-6 font-sans selection:bg-cyan-500 selection:text-zinc-950">
      <div className="max-w-2xl w-full flex flex-col items-center space-y-8">
        
        <div className="text-center space-y-4">
          <h1 className="text-6xl font-black tracking-tighter">
            Media<span className="text-cyan-500">Forge</span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-lg mx-auto">
            High-performance, local browser media conversion. 
            No servers. No limits. Zero data leaves your device.
          </p>
        </div>

        <div 
          onClick={() => fileInputRef.current?.click()}
          className={`w-full border-2 border-dashed rounded-3xl p-16 flex flex-col items-center justify-center transition-all duration-300 cursor-pointer group
            ${isConverting ? 'border-cyan-500 bg-cyan-500/5 pointer-events-none' : 'border-zinc-800 bg-zinc-900/20 hover:bg-zinc-900/50 hover:border-cyan-500/50'}
          `}
        >
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
            accept="video/*,audio/*"
          />

          {isConverting ? (
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-zinc-800 border-t-cyan-500 rounded-full animate-spin mb-6 mx-auto"></div>
              <h3 className="text-2xl font-bold text-zinc-100 mb-2">Forging MP3...</h3>
              <p className="text-cyan-500 font-mono text-xl">{progress}%</p>
            </div>
          ) : (
            <>
              <div className="bg-zinc-900 p-4 rounded-full mb-6 group-hover:scale-110 group-hover:bg-cyan-500/10 transition-transform duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-500">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="17 8 12 3 7 8"></polyline>
                  <line x1="12" y1="3" x2="12" y2="15"></line>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-zinc-100 mb-2">Select or drop media here</h3>
              <p className="text-zinc-500 text-sm font-mono bg-zinc-900 px-4 py-1 rounded-full mt-4">.mp4, .mkv, .wav ➔ .mp3</p>
            </>
          )}
        </div>

        {outputUrl && !isConverting && (
          <div className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex items-center justify-between animate-in fade-in slide-in-from-bottom-4">
            <div className="flex flex-col">
              <span className="text-sm text-zinc-400">Success!</span>
              <span className="font-mono text-cyan-400 truncate max-w-[200px] md:max-w-xs">
                {fileName?.replace(/\.[^/.]+$/, "")}.mp3
              </span>
            </div>
            <a 
              href={outputUrl} 
              download={`${fileName?.replace(/\.[^/.]+$/, "")}.mp3`}
              className="bg-cyan-500 text-zinc-950 px-6 py-3 rounded-xl font-bold hover:bg-cyan-400 transition-colors"
            >
              Download
            </a>
          </div>
        )}

      </div>
    </main>
  );
}