import { Injectable, signal } from '@angular/core';
import * as faceapi from '@vladmandic/face-api';

@Injectable({
    providedIn: 'root'
})
export class FaceDetectionService {
    private modelsLoaded = false;

    // Signal for current face detections
    detections = signal<faceapi.FaceDetection[]>([]);
    landmarks = signal<faceapi.FaceLandmarks68[]>([]);

    async loadModels() {
        if (this.modelsLoaded) return;

        const MODEL_URL = 'https://raw.githubusercontent.com/vladmandic/face-api/master/model/';

        await Promise.all([
            faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
            faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
            faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL)
        ]);

        this.modelsLoaded = true;
        console.log('Face API models loaded');
    }

    async detectFaces(videoElement: HTMLVideoElement) {
        if (!this.modelsLoaded) return;

        const options = new faceapi.TinyFaceDetectorOptions();

        const results = await faceapi.detectAllFaces(videoElement, options)
            .withFaceLandmarks();

        if (results) {
            this.detections.set(results.map(r => r.detection));
            this.landmarks.set(results.map(r => r.landmarks));
        }
    }
}
