import { Component, OnInit, ElementRef, ViewChild, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MediaCaptureService } from '../../services/media-capture.service';
import { AIProcessorService } from '../../services/ai-processor.service';
import { GlassCardComponent } from '../../core/components/glass-card/glass-card.component';
import { GlassButtonComponent } from '../../core/components/glass-button/glass-button.component';
import { GlassSpinnerComponent } from '../../core/components/glass-spinner/glass-spinner.component';
import { GlassProgressComponent } from '../../core/components/glass-progress/glass-progress.component';
import { GlassBadgeComponent } from '../../core/components/glass-badge/glass-badge.component';
import { AudioAnalysisService } from '../../services/audio-analysis.service';
import { FaceDetectionService } from '../../services/face-detection.service';

@Component({
  selector: 'app-studio',
  standalone: true,
  imports: [
    CommonModule,
    GlassCardComponent,
    GlassButtonComponent,
    GlassSpinnerComponent,
    GlassProgressComponent,
    GlassBadgeComponent
  ],
  template: `
    <div class="studio-container">
      <header class="studio-header">
        <app-glass-badge [variant]="'primary'">Studio v1.0</app-glass-badge>
        <h1>AI Video Performer</h1>
        <p>Record your performance and let AI handle the rest.</p>
      </header>

      <div class="studio-grid">
        <!-- Left Side: Source/Reference -->
        <app-glass-card class="reference-card" [title]="'Reference Video'" [icon]="'play_circle'">
          <div class="video-placeholder">
            <iframe 
              width="100%" 
              height="100%" 
              src="https://www.youtube.com/embed/9bZkp7q19f0?controls=0&showinfo=0&rel=0&autoplay=0" 
              title="YouTube video player" 
              frameborder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              referrerpolicy="strict-origin-when-cross-origin">
            </iframe>
          </div>
          <div class="card-footer">
            <span>Music: Gangnam Style - PSY</span>
          </div>
        </app-glass-card>

        <!-- Right Side: Capture Area -->
        <app-glass-card class="capture-card" [title]="'Recording Studio'" [icon]="'videocam'">
          <div class="capture-viewport" [class.processing]="aiStatus() !== 'idle' && aiStatus() !== 'completed'">
            <video #previewVideo autoplay playsinline [muted]="true" *ngIf="stream()"></video>
            <canvas #hudCanvas class="hud-overlay"></canvas>
            
            <div class="empty-state" *ngIf="!stream() && aiStatus() === 'idle'">
              <span class="material-icons large">camera_alt</span>
              <p>Camera is off</p>
              <app-glass-button (click)="startCamera()">Open Camera</app-glass-button>
            </div>

            <!-- Audio Visualizer -->
            <div class="audio-hud" *ngIf="stream() && aiStatus() === 'idle'">
              <svg viewBox="0 0 100 20" class="waveform">
                @for (freq of audioData(); track $index) {
                  <rect 
                    [attr.x]="$index * 1.5" 
                    [attr.y]="20 - (freq / 255) * 20" 
                    width="1" 
                    [attr.height]="(freq / 255) * 20" 
                    fill="rgba(0, 242, 254, 0.6)"
                  />
                }
              </svg>
            </div>

            <!-- AI Processing Overlay -->
            <div class="processing-overlay" *ngIf="aiStatus() === 'uploading' || aiStatus() === 'processing'">
              <app-glass-spinner [size]="'lg'"></app-glass-spinner>
              <h3>AI is performing magic...</h3>
              <p>{{ aiProgress() }}% Complete</p>
              <app-glass-progress [value]="aiProgress()" [label]="aiStatus()"></app-glass-progress>
            </div>

            <!-- Final Result -->
            <video #resultVideo controls *ngIf="aiStatus() === 'completed'" [src]="resultUrl()"></video>
          </div>

          <div class="controls" *ngIf="stream() || aiStatus() === 'completed'">
            <ng-container *ngIf="aiStatus() === 'idle'">
              <app-glass-button 
                [variant]="isRecording() ? 'accent' : 'primary'"
                (action)="toggleRecording()">
                {{ isRecording() ? 'Stop Recording' : 'Start Recording' }}
              </app-glass-button>
            </ng-container>

            <ng-container *ngIf="aiStatus() === 'completed'">
              <app-glass-button (action)="reset()">Try Again</app-glass-button>
              <app-glass-button [variant]="'primary'">Download Result</app-glass-button>
            </ng-container>
          </div>
        </app-glass-card>
      </div>
    </div>
  `,
  styles: [`
    .studio-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem;
    }

    .studio-header {
      margin-bottom: 2rem;
      text-align: center;
      
      h1 {
        font-size: 3rem;
        background: linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.5) 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        margin: 0.5rem 0;
      }

      p {
        color: rgba(255,255,255,0.6);
        font-size: 1.1rem;
      }
    }

    .studio-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
      
      @media (max-width: 900px) {
        grid-template-columns: 1fr;
      }
    }

    .video-placeholder {
      aspect-ratio: 16/9;
      background: rgba(0,0,0,0.3);
      border-radius: 8px;
      overflow: hidden;
      margin-bottom: 1rem;
    }

    .capture-viewport {
      aspect-ratio: 16/9;
      background: rgba(0,0,0,0.5);
      border-radius: 8px;
      overflow: hidden;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 1rem;
      border: 1px solid rgba(255,255,255,0.1);

      video {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .hud-overlay {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        z-index: 5;
        pointer-events: none;
      }
    }

    .audio-hud {
      position: absolute;
      bottom: 2rem;
      left: 1rem;
      right: 1rem;
      height: 40px;
      z-index: 6;
      background: rgba(0,0,0,0.2);
      border-radius: 4px;
      padding: 5px;
      backdrop-filter: blur(2px);
      
      .waveform {
        width: 100%;
        height: 100%;
      }
    }

    .empty-state {
      text-align: center;
      color: rgba(255,255,255,0.4);
      
      .material-icons {
        font-size: 4rem;
        margin-bottom: 1rem;
      }
    }

    .processing-overlay {
      position: absolute;
      inset: 0;
      background: rgba(15, 52, 96, 0.8);
      backdrop-filter: blur(8px);
      z-index: 10;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 2rem;
      text-align: center;

      h3 { margin: 1.5rem 0 0.5rem; }
      p { color: rgba(255,255,255,0.6); margin-bottom: 1.5rem; }
      
      glass-progress { width: 80%; }
    }

    .controls {
      display: flex;
      justify-content: center;
      gap: 1rem;
    }

    .card-footer {
      font-size: 0.85rem;
      color: rgba(255,255,255,0.4);
    }
  `]
})
export class StudioComponent implements OnInit {
  private mediaService = inject(MediaCaptureService);
  private aiService = inject(AIProcessorService);
  private faceService = inject(FaceDetectionService);
  private audioService = inject(AudioAnalysisService);

  @ViewChild('previewVideo') previewVideo!: ElementRef<HTMLVideoElement>;
  @ViewChild('hudCanvas') hudCanvas!: ElementRef<HTMLCanvasElement>;

  stream = this.mediaService.stream;
  isRecording = this.mediaService.isRecording;
  recordedBlob = this.mediaService.recordedBlob;

  aiStatus = this.aiService.status;
  aiProgress = this.aiService.progress;
  resultUrl = this.aiService.resultVideoUrl;

  audioData = this.audioService.frequencies;

  private animationId: number | null = null;

  async ngOnInit() {
    await this.faceService.loadModels();
  }

  async startCamera() {
    const stream = await this.mediaService.startPreview();
    if (this.previewVideo) {
      this.previewVideo.nativeElement.srcObject = stream;
      this.audioService.startAnalysis(stream);
      this.startFaceTracking();
    }
  }

  private startFaceTracking() {
    const video = this.previewVideo.nativeElement;
    const canvas = this.hudCanvas.nativeElement;
    const ctx = canvas.getContext('2d');

    const track = async () => {
      if (!this.stream() || this.aiStatus() !== 'idle') return;

      // Match canvas size to video
      if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
      }

      await this.faceService.detectFaces(video);
      this.drawHUD(ctx!, canvas.width, canvas.height);

      this.animationId = requestAnimationFrame(track);
    };

    track();
  }

  private drawHUD(ctx: CanvasRenderingContext2D, width: number, height: number) {
    ctx.clearRect(0, 0, width, height);

    const detections = this.faceService.detections();
    const landmarks = this.faceService.landmarks();

    // Draw tech-style markers
    ctx.strokeStyle = 'rgba(0, 242, 254, 0.8)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);

    detections.forEach((det, i) => {
      const box = det.box;

      // Draw corners only for a cooler HUD look
      const s = 40; // corner size

      // Top Left
      ctx.beginPath();
      ctx.moveTo(box.x, box.y + s); ctx.lineTo(box.x, box.y); ctx.lineTo(box.x + s, box.y);
      ctx.stroke();

      // Top Right
      ctx.beginPath();
      ctx.moveTo(box.right - s, box.y); ctx.lineTo(box.right, box.y); ctx.lineTo(box.right, box.y + s);
      ctx.stroke();

      // Bottom Left
      ctx.beginPath();
      ctx.moveTo(box.x, box.bottom - s); ctx.lineTo(box.x, box.bottom); ctx.lineTo(box.x + s, box.bottom);
      ctx.stroke();

      // Bottom Right
      ctx.beginPath();
      ctx.moveTo(box.right - s, box.bottom); ctx.lineTo(box.right, box.bottom); ctx.lineTo(box.right, box.bottom - s);
      ctx.stroke();

      // Draw scanline
      const scanY = box.y + (Date.now() % 2000 / 2000) * box.height;
      ctx.beginPath();
      ctx.setLineDash([]);
      ctx.strokeStyle = 'rgba(0, 242, 254, 0.3)';
      ctx.moveTo(box.x, scanY); ctx.lineTo(box.right, scanY);
      ctx.stroke();

      // Draw Landmarks
      if (landmarks[i]) {
        ctx.fillStyle = 'rgba(240, 147, 251, 0.6)';
        landmarks[i].positions.forEach(p => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1, 0, Math.PI * 2);
          ctx.fill();
        });
      }
    });
  }

  async toggleRecording() {
    if (this.isRecording()) {
      this.mediaService.stopRecording();
      // Wait for blob to be available
      setTimeout(async () => {
        const blob = this.recordedBlob();
        if (blob) {
          await this.aiService.processPerformance(blob, blob); // Using same blob for mock
        }
      }, 500);
    } else {
      this.mediaService.startRecording();
    }
  }

  reset() {
    this.aiService.reset();
    this.mediaService.recordedBlob.set(null);
    if (this.animationId) cancelAnimationFrame(this.animationId);
    this.audioService.stopAnalysis();
  }
}
