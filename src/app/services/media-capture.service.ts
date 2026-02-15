import { Injectable, signal } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class MediaCaptureService {
    private mediaRecorder: MediaRecorder | null = null;
    private chunks: Blob[] = [];

    stream = signal<MediaStream | null>(null);
    isRecording = signal<boolean>(false);
    recordedBlob = signal<Blob | null>(null);

    async startPreview() {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { width: 1280, height: 720 },
                audio: true
            });
            this.stream.set(stream);
            return stream;
        } catch (err) {
            console.error('Error accessing media devices:', err);
            throw err;
        }
    }

    stopPreview() {
        const stream = this.stream();
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            this.stream.set(null);
        }
    }

    startRecording() {
        const stream = this.stream();
        if (!stream) return;

        this.chunks = [];
        this.mediaRecorder = new MediaRecorder(stream, {
            mimeType: 'video/webm;codecs=vp9,opus'
        });

        this.mediaRecorder.ondataavailable = (e) => {
            if (e.data.size > 0) {
                this.chunks.push(e.data);
            }
        };

        this.mediaRecorder.onstop = () => {
            const blob = new Blob(this.chunks, { type: 'video/webm' });
            this.recordedBlob.set(blob);
            this.isRecording.set(false);
        };

        this.mediaRecorder.start();
        this.isRecording.set(true);
    }

    stopRecording() {
        if (this.mediaRecorder && this.isRecording()) {
            this.mediaRecorder.stop();
        }
    }
}
