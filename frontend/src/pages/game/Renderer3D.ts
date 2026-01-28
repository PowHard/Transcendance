import * as THREE from "three"; 
import type { GameState } from "./types";

// =======================
// 🎨 ARCADE SPACE PALETTE
// =======================

// Scene colors
const BACKGROUND      = 0x050814; // deep night blue

// Table colors
const TABLE_BASE      = 0x0b1026; // dark blue
const TABLE_CENTER    = 0x3b1c5a; // space purple
const TABLE_LINES     = 0x7fdfff; // light cyan/purple

// Paddles colors
const PADDLE_MAIN     = 0x00e5ff; // neon cyan
const PADDLE_EMISSIVE = 0x006677; // cyan glow

// Ball colors
const BALL_MAIN       = 0xfff27a; // light yellow

// Lights
const NEON_LIGHT      = 0x6f2cff; // neon purple
const AMBIENT_LIGHT   = 0x1a1f3a; // very soft blue/purple

export class Renderer3D {
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    
    // 3D objects
    leftPaddleMesh: THREE.Group;
    rightPaddleMesh: THREE.Group;
    ballMesh: THREE.Mesh;
    tableMesh: THREE.Group;

    //consts
    private tableCache?: THREE.Group;
    private leftPaddleCache?: THREE.Mesh;
    private rightPaddleCache?: THREE.Mesh;
    private leftPaddleX: number;
    private rightPaddleX: number;
    private paddlesConstZ: number;
    private halfHeight: number;
    private halfWidth: number;
    private CAMERA_START = new THREE.Vector3(0, 260, 0);
    private CAMERA_END = new THREE.Vector3(-260, 360, 260);
    private cameraCountdownStarted = false;

    //camera
    private cameraAnimProgress = 0; // 0 → 1
    private cameraAnimating = false;
    private ANIM_DURATION = 0;
    private FRAME_TIME = 0;

    constructor(container: HTMLCanvasElement) {
        //base init
        this.leftPaddleX = 0;
        this.rightPaddleX = 0;
        this.paddlesConstZ = 0;
        this.halfHeight = 0;
        this.halfWidth = 0;
        this.ANIM_DURATION = 3;
        this.FRAME_TIME = 60 * this.ANIM_DURATION;

        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(BACKGROUND);

        // Camera setup
        this.camera = new THREE.PerspectiveCamera(
            75,
            container.clientWidth / container.clientHeight, // temporary aspect ratio, updated on render
            0.1,
            1000
        );
        this.camera.position.set(0, 260, 0); // overhead view
        this.camera.lookAt(0, 0, 0);

        // Renderer setup
        this.renderer = new THREE.WebGLRenderer({ canvas: container, antialias: true });

        // Neon directional light
        const light = new THREE.DirectionalLight(NEON_LIGHT, 1);
        light.position.set(0, 50, 50);
        this.scene.add(light);

        // Ball highlight light (for extra glow)
        const ballLight = new THREE.DirectionalLight(0xffffff, 0.6);
        ballLight.position.set(0, 80, 0);
        ballLight.castShadow = true;
        this.scene.add(ballLight);

        // Ambient light for soft illumination
        const ambient = new THREE.AmbientLight(AMBIENT_LIGHT, 0.5);
        this.scene.add(ambient);

        // Initialize table group (empty for now)
        this.tableMesh = new THREE.Group();
        this.scene.add(this.tableMesh);

        // Initialize paddles as empty groups
        this.leftPaddleMesh = new THREE.Group();
        this.rightPaddleMesh = new THREE.Group();
        this.scene.add(this.leftPaddleMesh);
        this.scene.add(this.rightPaddleMesh);

        // Create the ball mesh
        this.ballMesh = this.createBall(10);
        this.scene.add(this.ballMesh);
    }

    startCameraCountdownAnimation() {
        this.cameraAnimProgress = 0;
        this.cameraAnimating = true;
    }

    cameraAnimation() {
        // Camera animation during 3s countdown
        if (this.cameraAnimating) {
            // deltaTime approximatif (si ton render est appelé ~60fps)
            this.cameraAnimProgress += 1 / this.FRAME_TIME;

            const t = Math.min(this.cameraAnimProgress, 1);
            const smoothT = t * t * (3 - 2 * t);
            // interpolation de la position
            this.camera.position.y = THREE.MathUtils.lerp(this.CAMERA_START.y, this.CAMERA_END.y, smoothT);
            this.camera.position.z = THREE.MathUtils.lerp(this.CAMERA_START.z, this.CAMERA_END.z, smoothT);

            // la caméra regarde toujours le centre
            this.camera.lookAt(0, 0, 0);

            if (smoothT >= 1) {
                this.cameraAnimating = false;
            }
        }
    }
    // Creates the table with a central rectangle and connecting lines
    createTable(width: number, height: number) {
        const group = new THREE.Group();

        // Base plane
        const geometry = new THREE.PlaneGeometry(width, height);
        const material = new THREE.MeshStandardMaterial({ color: TABLE_BASE, side: THREE.DoubleSide });
        const plane = new THREE.Mesh(geometry, material);
        plane.rotation.x = -Math.PI / 2; // horizontal plane
        group.add(plane);

        // Smaller central rectangle to give 3D illusion
        const centerWidth = width * 0.6;
        const centerHeight = height * 0.6;
        const centerGeo = new THREE.PlaneGeometry(centerWidth, centerHeight);
        const centerMat = new THREE.MeshStandardMaterial({ color: TABLE_CENTER, side: THREE.DoubleSide });
        const centerPlane = new THREE.Mesh(centerGeo, centerMat);
        centerPlane.position.y = 0.1; // slightly above base
        centerPlane.rotation.x = -Math.PI / 2;
        group.add(centerPlane);

        // Lines connecting outer rectangle to center rectangle
        const lineMat = new THREE.LineBasicMaterial({ color: TABLE_LINES });
        const points = [
            new THREE.Vector3(-width/2, 0.11, -height/2),
            new THREE.Vector3(-centerWidth/2, 0.11, -centerHeight/2),
            new THREE.Vector3(width/2, 0.11, -height/2),
            new THREE.Vector3(centerWidth/2, 0.11, -centerHeight/2),
            new THREE.Vector3(-width/2, 0.11, height/2),
            new THREE.Vector3(-centerWidth/2, 0.11, centerHeight/2),
            new THREE.Vector3(width/2, 0.11, height/2),
            new THREE.Vector3(centerWidth/2, 0.11, centerHeight/2),
        ];

        for (let i=0; i<points.length; i+=2){
            const geom = new THREE.BufferGeometry().setFromPoints([points[i], points[i+1]]);
            const line = new THREE.Line(geom, lineMat);
            group.add(line);
        }
        return group;
    }

    private getTable(width: number, height: number): THREE.Group {
        if (!this.tableCache)
            this.tableCache = this.createTable(width, height);
        return this.tableCache;
    }

    private getPaddleMesh(paddle: { width: number; height: number }): THREE.Mesh {
        return new THREE.Mesh(
            new THREE.BoxGeometry(paddle.width, 5, paddle.height * 1.2),
            new THREE.MeshStandardMaterial({
                color: PADDLE_MAIN,
                emissive: PADDLE_EMISSIVE,
                emissiveIntensity: 0.6,
                metalness: 0.5,
                roughness: 0.3
            })
        );
    }

    // Create ball mesh
    createBall(radius: number) {
        const geom = new THREE.SphereGeometry(radius, 32, 32);
        const mat = new THREE.MeshStandardMaterial({
            color: BALL_MAIN,
            metalness: 0.2,
            roughness: 0.4
        });
        const ball = new THREE.Mesh(geom, mat);
        ball.castShadow = true; // ball casts shadow on table
        return ball;
    }

    render(state: GameState) {
        const { width, height } = state.table;
        
        // Update renderer size if canvas dimensions changed
        if (this.renderer.domElement.width !== width || this.renderer.domElement.height !== height) {
            this.renderer.setSize(width, height);
            this.camera.aspect = width / height;
            this.camera.updateProjectionMatrix();
            //init half dimensions
            this.halfWidth = width / 2;
            this.halfHeight = height / 2;
        }

        if (state.phase === "IDLE" && this.cameraCountdownStarted) {
            this.cameraCountdownStarted = false;
            this.cameraAnimating = false;
            this.camera.position.set(0, 260, 0);
            this.camera.lookAt(0, 0, 0);
        }
        else if (state.phase === "COUNTDOWN" && !this.cameraCountdownStarted) {
            this.startCameraCountdownAnimation();
            this.cameraCountdownStarted = true;
        }
        this.cameraAnimation();
        // Recreate table every frame (could optimize by only updating on resize)
        if (this.tableMesh.children.length === 0) {
            const table = this.getTable(width, height);
            this.tableMesh.add(table);
        }

        //get paddle meshs and const x and z once
        if (!this.leftPaddleCache) {
            this.leftPaddleCache = this.getPaddleMesh(state.leftPaddle);
            this.leftPaddleCache.position.y = 5;
            this.leftPaddleMesh.add(this.leftPaddleCache);
            //init const lef x and both z
            this.leftPaddleX = state.leftPaddle.x - this.halfWidth;
            this.paddlesConstZ = this.halfHeight - state.leftPaddle.height / 2;
        }

        if (!this.rightPaddleCache) {
            this.rightPaddleCache = new THREE.Mesh(this.leftPaddleCache.geometry, this.leftPaddleCache.material);
            this.rightPaddleCache.position.y = 5;
            this.rightPaddleMesh.add(this.rightPaddleCache);
            //init const right x
            this.rightPaddleX = state.rightPaddle.x - this.halfWidth + 10;
        }

        // Update positions
        this.leftPaddleMesh.position.set(this.leftPaddleX, 0, state.leftPaddle.y - this.paddlesConstZ);
        this.rightPaddleMesh.position.set(this.rightPaddleX, 0, state.rightPaddle.y - this.paddlesConstZ);

        // Update ball position
        this.ballMesh.position.set(state.ball.x - this.halfWidth, 5, state.ball.y - this.halfHeight);

        // Render the scene
        this.renderer.render(this.scene, this.camera);
    }
}