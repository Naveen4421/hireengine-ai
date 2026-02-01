import { FaceMesh } from '@mediapipe/face_mesh';
import { Camera } from '@mediapipe/camera_utils';

export class GazeTracker {
    constructor(videoElement, onGazeWarn) {
        this.videoElement = videoElement;
        this.onGazeWarn = onGazeWarn;
        this.faceMesh = null;
        this.camera = null;
        this.lastGaze = 'CENTER';
        this.violationStartTime = null;
        this.isRunning = false;

        // Tune thresholds (0-1 scale)
        // 0.5 is approx center.
        // > 0.6 = Looking Right (User's Right, Screen Left)
        // < 0.4 = Looking Left (User's Left, Screen Right)
        this.HORIZONTAL_THRESHOLD_RIGHT = 0.60;
        this.HORIZONTAL_THRESHOLD_LEFT = 0.40;

        this.init();
    }

    async init() {
        // Use generic CDN to avoid 404s
        this.faceMesh = new FaceMesh({
            locateFile: (file) => {
                return `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`;
            }
        });

        this.faceMesh.setOptions({
            maxNumFaces: 1,
            refineLandmarks: true,
            minDetectionConfidence: 0.5,
            minTrackingConfidence: 0.5
        });

        this.faceMesh.onResults(this.onResults.bind(this));

        if (this.videoElement) {
            this.startTracking();
        }
    }

    startTracking() {
        this.isRunning = true;
        console.log("[GazeTracker] Starting tracking loop...");
        const process = async () => {
            if (!this.isRunning) return;
            if (this.videoElement && this.videoElement.readyState === 4) {
                try {
                    await this.faceMesh.send({ image: this.videoElement });
                } catch (e) {
                    console.error("[GazeTracker] FaceMesh Error:", e);
                }
            } else {
                // console.warn("[GazeTracker] Video not ready...");
            }
            requestAnimationFrame(process);
        };
        process();
    }

    stop() {
        this.isRunning = false;
        if (this.faceMesh) {
            this.faceMesh.close();
        }
    }

    onResults(results) {
        if (!results.multiFaceLandmarks || results.multiFaceLandmarks.length === 0) {
            return;
        }

        const landmarks = results.multiFaceLandmarks[0];

        // Right Eye: 33 (Inner), 133 (Outer), 468 (Iris)
        // Left Eye: 362 (Inner), 263 (Outer), 473 (Iris)
        const rightEye = this.getEyeState(landmarks, 133, 33, 468);
        const leftEye = this.getEyeState(landmarks, 263, 362, 473);

        const score = (rightEye.xRatio + leftEye.xRatio) / 2;
        const gaze = this.determineGaze(score);

        // Debug Log
        if (Math.random() < 0.05) {
            console.log(`[Gaze] Score: ${score.toFixed(2)} -> ${gaze}`);
        }

        const debugData = { score, gaze };

        if (gaze !== 'CENTER') {
            if (!this.violationStartTime) {
                this.violationStartTime = Date.now();
            } else if (Date.now() - this.violationStartTime > 1000) {
                this.onGazeWarn(gaze, debugData);
            }
        } else {
            this.violationStartTime = null;
            this.onGazeWarn(null, debugData);
        }
    }

    getEyeState(landmarks, outerIdx, innerIdx, irisIdx) {
        const outer = landmarks[outerIdx];
        const inner = landmarks[innerIdx];
        const iris = landmarks[irisIdx];

        // Simple linear interpolation for X
        const linearRatio = (iris.x - inner.x) / (outer.x - inner.x);
        return { xRatio: linearRatio };
    }

    determineGaze(score) {
        if (score > this.HORIZONTAL_THRESHOLD_RIGHT) {
            return 'LOOKING RIGHT';
        } else if (score < this.HORIZONTAL_THRESHOLD_LEFT) {
            return 'LOOKING LEFT';
        }
        return 'CENTER';
    }
}
