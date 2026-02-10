import * as THREE from "three"; 
import type { GameState } from "./types";
import wood_texture from "../../assets/avatars/wood_texture.jpg";

// =======================
// 🎨 ARCADE SPACE PALETTE
// =======================

// Scene colors
const BACKGROUND      = 0x050814; // deep night blue

// Table colors
const BLACK           = 0x000000; // black
const WHITE           = 0xffffff; // white

// Paddles colors
const PADDLE_MAIN     = 0x00e5ff; // neon cyan
const PADDLE_EMISSIVE = 0x006677; // cyan glow

// Ball colors
const BALL_MAIN       = 0xfff27a; // light yellow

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
    private activate_camera = false;
    private cameraAngle = 0;
    private cameraInput = { leftA: false, rightD: false, leftArrow: false, rightArrow: false };

    constructor(container: HTMLCanvasElement) {
        //base init
        this.leftPaddleX = 0;
        this.rightPaddleX = 0;
        this.paddlesConstZ = 0;
        this.halfHeight = 0;
        this.halfWidth = 0;
        this.ANIM_DURATION = 1;
        this.FRAME_TIME = 60 * this.ANIM_DURATION;
        window.addEventListener("keydown", this.onCameraKeyDown);
        window.addEventListener("keyup", this.onCameraKeyUp);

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
        const light = new THREE.DirectionalLight(WHITE, 1);
        light.position.set(0, 50, 50);
        this.scene.add(light);
        const ambient = new THREE.AmbientLight(WHITE, 0.8); // blanc plus intense
        this.scene.add(ambient);

        // Ball highlight light (for extra glow)
        const ballLight = new THREE.DirectionalLight(WHITE, 0.6);
        ballLight.position.set(0, 80, 0);
        ballLight.castShadow = true;
        this.scene.add(ballLight);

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

    //camera movement
    private onCameraKeyDown = (e: KeyboardEvent) => {
        switch (e.key) {
        case "a":
            this.cameraInput.leftA = true;
            break;
        case "d":
            this.cameraInput.rightD = true;
            break;
        case "ArrowLeft":
            this.cameraInput.leftArrow = true;
            break;
        case "ArrowRight":
            this.cameraInput.rightArrow = true;
            break;
    }
    };

    private onCameraKeyUp = (e: KeyboardEvent) => {
        switch (e.key) {
        case "a":
            this.cameraInput.leftA = false;
            break;
        case "d":
            this.cameraInput.rightD = false;
            break;
        case "ArrowLeft":
            this.cameraInput.leftArrow = false;
            break;
        case "ArrowRight":
            this.cameraInput.rightArrow = false;
            break;
    }
    };

    updateCameraRotation(state: GameState) {
        if (state.phase !== "RUNNING") return;

        const rotationSpeed = 0.02;
        const radius = 260;     // distance autour du plateau
        const height = 360;     // hauteur fixe de la caméra

        // Contrôle manuel gauche/droite
        const wantsLeft = this.cameraInput.leftA || this.cameraInput.leftArrow;
        const wantsRight = this.cameraInput.rightD || this.cameraInput.rightArrow;
        if (wantsLeft === wantsRight) return;
        if (wantsLeft) {
            this.cameraAngle -= rotationSpeed;
        } else {
            this.cameraAngle += rotationSpeed;
        }

        // Orbite horizontale autour du centre
        this.camera.position.x = Math.sin(this.cameraAngle) * radius;
        this.camera.position.z = Math.cos(this.cameraAngle) * radius;
        this.camera.position.y = height;

        // Toujours regarder le centre du plateau
        this.camera.lookAt(0, 0, 0);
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

        // Base plane blanc
        const geometry = new THREE.PlaneGeometry(width * 1.025, height);
        const material = new THREE.MeshStandardMaterial({ color: WHITE, side: THREE.DoubleSide });
        const plane = new THREE.Mesh(geometry, material);
        plane.rotation.x = -Math.PI / 2;
        group.add(plane);

        // Ligne pointillée noire au milieu
        const points = [
            new THREE.Vector3(0, 0.5, -height / 2), // bas
            new THREE.Vector3(0, 0.5, height / 2)   // haut
        ];
        const lineGeometry = new THREE.BufferGeometry().setFromPoints(points);
        const lineMaterial = new THREE.LineDashedMaterial({
            color: BLACK,
            dashSize: 5,
            gapSize: 5,
            linewidth: 2
        });
        const line = new THREE.Line(lineGeometry, lineMaterial);
        line.computeLineDistances();
        group.add(line);

        // Bordures volumineuses
        const borderHeight = 20;
        const borderThickness = 15;
        // Loader de textures
        const textureLoader = new THREE.TextureLoader();
        const woodTexture = textureLoader.load(wood_texture);

        // Répétition pour que le bois soit proportionné
        woodTexture.wrapS = THREE.RepeatWrapping;
        woodTexture.wrapT = THREE.RepeatWrapping;

        // Ajuste la répétition selon la taille de tes bordures
        woodTexture.repeat.set(2, 1); // 2 fois horizontalement, 1 verticalement

        // Matériau avec texture bois
        const borderMaterial = new THREE.MeshStandardMaterial({ map: woodTexture });

        // Bord gauche
        const leftBorderGeom = new THREE.BoxGeometry(borderThickness, borderHeight, height + borderThickness * 2);
        const leftBorder = new THREE.Mesh(leftBorderGeom, borderMaterial);
        leftBorder.position.set(-width / 2 - borderThickness / 2, borderHeight / 2, 0);
        group.add(leftBorder);

        // Bord haut
        const topBorderGeom = new THREE.BoxGeometry(width, borderHeight, borderThickness);
        const topBorder = new THREE.Mesh(topBorderGeom, borderMaterial);
        topBorder.position.set(0, borderHeight / 2, -height / 2 - borderThickness / 2);
        group.add(topBorder);

        // Dupliquer et miroir pour bord droit et bas
        const rightBorder = leftBorder.clone();
        rightBorder.position.x *= -1; // miroir horizontal
        group.add(rightBorder);

        const bottomBorder = topBorder.clone();
        bottomBorder.position.z *= -1; // miroir vertical
        group.add(bottomBorder);

        // Bordures "zones de but" (noires)
        const goalHeight = borderHeight / 2;       // moitié basse
        const goalMaterial = new THREE.MeshStandardMaterial({ color: BLACK });

        // Bord gauche - zone de but
        const leftGoalGeom = new THREE.BoxGeometry(borderThickness, goalHeight, height);
        const leftGoal = new THREE.Mesh(leftGoalGeom, goalMaterial);
        leftGoal.position.set(
            -width / 2 - borderThickness / 2 + 1,      // même X que la bordure
            goalHeight / 2,                         // centré sur la moitié basse
            0                                      // centré Z
        );
        group.add(leftGoal);

        // Bord droit - zone de but
        const rightGoal = leftGoal.clone();
        rightGoal.position.x *= -1;               // miroir horizontal
        group.add(rightGoal);

        return group;
    }

    private getTable(width: number, height: number): THREE.Group {
        if (!this.tableCache)
            this.tableCache = this.createTable(width, height);
        return this.tableCache;
    }

    private getPaddleMesh(paddle: { width: number; height: number }): THREE.Mesh {
        return new THREE.Mesh(
            new THREE.BoxGeometry(paddle.width, 10, paddle.height * 1.1),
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
            this.cameraAnimating = false;
            this.camera.position.set(0, 260, 0);
            this.camera.lookAt(0, 0, 0);
        }
        else if (state.phase === "COUNTDOWN" && !this.cameraCountdownStarted) {
            this.startCameraCountdownAnimation();
            this.cameraCountdownStarted = true;
        }
        this.cameraAnimation();
        if (state.phase === "RUNNING" && !this.activate_camera)
            this.activate_camera = true;
        if (this.activate_camera)
            this.updateCameraRotation(state);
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