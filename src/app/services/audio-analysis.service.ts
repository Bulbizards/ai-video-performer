import { Injectable, signal } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class AudioAnalysisService {
    private audioContext: AudioContext | null = null;
    private analyzer: AnalyserNode | null = null;
    private dataArray: Uint8Array | null = null;
    private animationId: number | null = null;

    // Signal to provide real-time volume/frequency data
    volume = signal<number>(0);
    frequencies = signal<number[]>([]);

    startAnalysis(stream: MediaStream) {
        this.stopAnalysis();

        this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        const source = this.audioContext.createMediaStreamSource(stream);
        this.analyzer = this.audioContext.createAnalyser();
        this.analyzer.fftSize = 256;

        source.connect(this.analyzer);

        const bufferLength = this.analyzer.frequencyBinCount;
        this.dataArray = new Uint8Array(bufferLength);

        const update = () => {
            if (!this.analyzer || !this.dataArray) return;

            (this.analyzer as any).getByteFrequencyData(this.dataArray);

            // Calculate average volume
            let sum = 0;
            for (let i = 0; i < this.dataArray.length; i++) {
                sum += this.dataArray[i];
            }
            this.volume.set(sum / this.dataArray.length);

            // Convert to regular array for the signal
            this.frequencies.set(Array.from(this.dataArray));

            this.animationId = requestAnimationFrame(update);
        };

        update();
    }

    stopAnalysis() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
        if (this.audioContext) {
            this.audioContext.close();
            this.audioContext = null;
        }
        this.analyzer = null;
        this.dataArray = null;
        this.volume.set(0);
        this.frequencies.set([]);
    }
}
