import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as THREE from 'three';
// @ts-ignore
import { CSS3DRenderer, CSS3DObject } from 'three/examples/jsm/renderers/CSS3DRenderer.js';
// @ts-ignore
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { DesktopComponent } from '../desktop/desktop';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, DesktopComponent],
  template: `
    <div #container class="w-full h-screen overflow-hidden relative">
       <!-- The Desktop Component Wrapper for 3D -->
       <div #desktopWrapper class="bg-[#008080] rounded-sm overflow-hidden" 
            style="width: 800px; height: 600px; transform-origin: center center;">
          <app-desktop></app-desktop>
       </div>
    </div>
  `,
  styles: [`
    :host { display: block; }
  `]
})
export class ExperienceComponent implements AfterViewInit, OnDestroy {
  @ViewChild('container') containerRef!: ElementRef;
  @ViewChild('desktopWrapper') desktopWrapperRef!: ElementRef;

  scene!: THREE.Scene;
  camera!: THREE.PerspectiveCamera;
  renderer!: THREE.WebGLRenderer;
  cssRenderer!: CSS3DRenderer;
  controls!: any;
  
  monitorGroup!: THREE.Group;
  cssObject!: CSS3DObject;
  rafId: any;

  constructor() {}

  ngAfterViewInit() {
    this.initThree();
    this.createRoom();
    this.createDesk();
    this.createMonitor();
    this.createKeyboard();
    this.createMouse();
    this.animate();
  }

  @HostListener('window:resize')
  onResize() {
    this.onWindowResize();
  }

  initThree() {
    const width = this.containerRef.nativeElement.clientWidth;
    const height = this.containerRef.nativeElement.clientHeight;

    this.scene = new THREE.Scene();
    
    // CAMERA - Default view
    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    this.camera.position.set(0, 1.8, 7);
    this.camera.lookAt(0, 0.5, 0);

    // WEBGL RENDERER
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.domElement.style.position = 'absolute';
    this.renderer.domElement.style.top = '0';
    this.renderer.domElement.style.zIndex = '1'; 
    this.containerRef.nativeElement.appendChild(this.renderer.domElement);

    // CSS3D RENDERER
    this.cssRenderer = new CSS3DRenderer();
    this.cssRenderer.setSize(width, height);
    this.cssRenderer.domElement.style.position = 'absolute';
    this.cssRenderer.domElement.style.top = '0';
    this.cssRenderer.domElement.style.zIndex = '2';
    this.cssRenderer.domElement.style.pointerEvents = 'none';
    this.containerRef.nativeElement.appendChild(this.cssRenderer.domElement);

    // Enable pointer events on the desktop wrapper and all its children
    setTimeout(() => {
      if (this.desktopWrapperRef?.nativeElement) {
        this.desktopWrapperRef.nativeElement.style.pointerEvents = 'auto';
      }
    }, 100);

    // ORBIT CONTROLS
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.05;
    this.controls.enableZoom = true;
    this.controls.enablePan = false;
    this.controls.minDistance = 2.5;
    this.controls.maxDistance = 10;
    this.controls.target.set(0, 0.5, 0);
    this.controls.maxPolarAngle = Math.PI / 2.1;
    this.controls.minPolarAngle = Math.PI / 6;
    
    // Limit horizontal rotation so we stay in front of the monitor
    this.controls.minAzimuthAngle = -Math.PI / 2.5; // ~ -72 degrees
    this.controls.maxAzimuthAngle = Math.PI / 2.5;  // ~ 72 degrees

    // LIGHTING
    // Ambient - much brighter base light
    const ambient = new THREE.AmbientLight(0x7070a0, 2);
    this.scene.add(ambient);

    // Main window light (moonlight pouring in)
    const windowLight = new THREE.SpotLight(0xaaccff, 25);
    windowLight.position.set(0, 5, -8);
    windowLight.target.position.set(0, 0, 0);
    windowLight.angle = Math.PI / 4;
    windowLight.penumbra = 0.3;
    windowLight.decay = 1.5;
    windowLight.distance = 25;
    windowLight.castShadow = true;
    windowLight.shadow.mapSize.width = 1024;
    windowLight.shadow.mapSize.height = 1024;
    this.scene.add(windowLight);
    this.scene.add(windowLight.target);

    // Warm indoor light coming from "behind" the camera - much brighter
    const warmLight = new THREE.PointLight(0xffccaa, 2.5);
    warmLight.position.set(-2, 4, 6);
    this.scene.add(warmLight);

    // New light source opposite to the window (from the side)
    const sideLight = new THREE.PointLight(0xffeecc, 1.5);
    sideLight.position.set(4, 3, 5);
    this.scene.add(sideLight);
  }

  createRoom() {
    const textureLoader = new THREE.TextureLoader();
    const wallTex = textureLoader.load('wall texture.jfif');
    wallTex.wrapS = wallTex.wrapT = THREE.RepeatWrapping;
    wallTex.repeat.set(2, 2);

    const floorTex = textureLoader.load('floor texture.jfif');
    floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
    floorTex.repeat.set(4, 4);

    // Wall material
    const wallMaterial = new THREE.MeshStandardMaterial({ 
      map: wallTex,
      color: 0xffffff,
      roughness: 0.9,
    });

    // Back wall
    const backWallGeo = new THREE.PlaneGeometry(30, 20);
    const backWall = new THREE.Mesh(backWallGeo, wallMaterial);
    backWall.position.set(0, 4, -1.8);
    backWall.receiveShadow = true;
    this.scene.add(backWall);

    // Side Walls (Left & Right)
    const sideWallGeo = new THREE.PlaneGeometry(30, 20);
    const leftWall = new THREE.Mesh(sideWallGeo, wallMaterial);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(-10, 4, 3);
    leftWall.receiveShadow = true;
    this.scene.add(leftWall);

    const rightWall = new THREE.Mesh(sideWallGeo, wallMaterial);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(10, 4, 3);
    rightWall.receiveShadow = true;
    this.scene.add(rightWall);

    // Floor
    const floorGeo = new THREE.PlaneGeometry(30, 30);
    const floorMat = new THREE.MeshStandardMaterial({ 
      map: floorTex,
      color: 0xffffff,
      roughness: 0.8,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2.75;
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Window frame
    const windowGroup = new THREE.Group();
    windowGroup.position.set(0, 3, -1.78); 
    this.scene.add(windowGroup);

    const frameMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
    const winWidth = 6;
    const winHeight = 4;
    const frameGeoH = new THREE.BoxGeometry(winWidth, 0.1, 0.1);
    const frameGeoV = new THREE.BoxGeometry(0.1, winHeight, 0.1);

    const top = new THREE.Mesh(frameGeoH, frameMat); top.position.y = winHeight/2; windowGroup.add(top);
    const bottom = new THREE.Mesh(frameGeoH, frameMat); bottom.position.y = -winHeight/2; windowGroup.add(bottom);
    const left = new THREE.Mesh(frameGeoV, frameMat); left.position.x = -winWidth/2; windowGroup.add(left);
    const right = new THREE.Mesh(frameGeoV, frameMat); right.position.x = winWidth/2; windowGroup.add(right);
    const middleC = new THREE.Mesh(frameGeoV, frameMat); windowGroup.add(middleC);
    
    // Grid mullions
    const mulV1 = new THREE.Mesh(frameGeoV, frameMat); mulV1.position.x = -winWidth/4; windowGroup.add(mulV1);
    const mulV2 = new THREE.Mesh(frameGeoV, frameMat); mulV2.position.x = winWidth/4; windowGroup.add(mulV2);
    const middleH = new THREE.Mesh(frameGeoH, frameMat); windowGroup.add(middleH);

    // Window light/glass effect
    const glassGeo = new THREE.PlaneGeometry(winWidth, winHeight);
    const glassMat = new THREE.MeshBasicMaterial({ color: 0x001133 }); // Night sky
    const glass = new THREE.Mesh(glassGeo, glassMat);
    glass.position.z = -0.01; 
    windowGroup.add(glass);

    // Curtains
    const curtainMat = new THREE.MeshStandardMaterial({ 
      color: 0x882222, // Dark red
      side: THREE.DoubleSide,
      roughness: 1.0
    });
    
    // Left curtain (wavy shape)
    const curtainGeoL = new THREE.PlaneGeometry(2, 4.5, 5, 20);
    const posL = curtainGeoL.attributes['position'];
    for(let i=0; i<posL.count; i++) {
        const x = posL.getX(i);
        const y = posL.getY(i);
        posL.setZ(i, Math.sin(y * 4) * 0.15);
    }
    const curtainL = new THREE.Mesh(curtainGeoL, curtainMat);
    curtainL.position.set(-winWidth/2 - 0.5, -0.2, 0.2);
    windowGroup.add(curtainL);

    // Right curtain
    const curtainR = new THREE.Mesh(curtainGeoL.clone(), curtainMat);
    curtainR.position.set(winWidth/2 + 0.5, -0.2, 0.2);
    windowGroup.add(curtainR);

    // Wall clock (circle) - moved to side
    const clockGeo = new THREE.CircleGeometry(0.5, 32);
    const clockMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
    const clock = new THREE.Mesh(clockGeo, clockMat);
    clock.position.set(-6, 4, -1.75);
    this.scene.add(clock);

    // Retro poster - moved to other side
    const posterGeo = new THREE.PlaneGeometry(1.5, 2);
    const posterMat = new THREE.MeshStandardMaterial({ color: 0xcc9966 });
    const poster = new THREE.Mesh(posterGeo, posterMat);
    poster.position.set(8, 4, -1.75);
    this.scene.add(poster);
  }

  createDesk() {
    const textureLoader = new THREE.TextureLoader();
    const deskTex = textureLoader.load('desk texture.jfif');

    const woodMaterial = new THREE.MeshStandardMaterial({ 
      map: deskTex,
      color: 0xffffff,
      roughness: 0.8,
    });

    const deskTopGeo = new THREE.BoxGeometry(5, 0.1, 2.5);
    const deskTop = new THREE.Mesh(deskTopGeo, woodMaterial);
    deskTop.position.set(0, -1.2, 0);
    deskTop.receiveShadow = true;
    this.scene.add(deskTop);

    const legGeo = new THREE.BoxGeometry(0.15, 1.5, 0.15);
    const legPositions = [
      [-2.3, -2, -1.1], [2.3, -2, -1.1],
      [-2.3, -2, 1.1], [2.3, -2, 1.1]
    ];
    legPositions.forEach(pos => {
      const leg = new THREE.Mesh(legGeo, woodMaterial);
      leg.position.set(pos[0], pos[1], pos[2]);
      leg.castShadow = true;
      this.scene.add(leg);
    });
  }

  createMonitor() {
    this.monitorGroup = new THREE.Group();
    this.scene.add(this.monitorGroup);

    const scaleFactor = 0.003;
    const screenWidth = 800 * scaleFactor;
    const screenHeight = 600 * scaleFactor;

    const frameMaterial = new THREE.MeshStandardMaterial({ 
      color: 0xd4d0c8,
      roughness: 0.7,
      metalness: 0.1
    });

    const frameDepth = 0.8;
    const frameGeometry = new THREE.BoxGeometry(screenWidth + 0.4, screenHeight + 0.4, frameDepth);
    const frame = new THREE.Mesh(frameGeometry, frameMaterial);
    frame.position.z = -frameDepth / 2;
    frame.castShadow = true;
    this.monitorGroup.add(frame);

    const bezelGeometry = new THREE.BoxGeometry(screenWidth + 0.1, screenHeight + 0.1, 0.05);
    const bezelMaterial = new THREE.MeshStandardMaterial({ color: 0x1a1a1a });
    const bezel = new THREE.Mesh(bezelGeometry, bezelMaterial);
    bezel.position.z = 0.02;
    this.monitorGroup.add(bezel);

    const neckGeo = new THREE.CylinderGeometry(0.15, 0.2, 0.5, 8);
    const neck = new THREE.Mesh(neckGeo, frameMaterial);
    neck.position.set(0, -screenHeight / 2 - 0.35, -0.2);
    this.monitorGroup.add(neck);

    const baseGeo = new THREE.CylinderGeometry(0.6, 0.7, 0.08, 16);
    const base = new THREE.Mesh(baseGeo, frameMaterial);
    base.position.set(0, -screenHeight / 2 - 0.6, -0.1);
    this.monitorGroup.add(base);

    this.cssObject = new CSS3DObject(this.desktopWrapperRef.nativeElement);
    this.cssObject.scale.set(scaleFactor, scaleFactor, scaleFactor);
    this.cssObject.position.set(0, 0, 0.05);
    this.monitorGroup.add(this.cssObject);

    this.monitorGroup.position.set(0, 0.5, -0.3);
  }

  createKeyboard() {
    const keyboardGroup = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xd4d0c8, roughness: 0.7 });
    const keyMat = new THREE.MeshStandardMaterial({ color: 0xfafafa, roughness: 0.5 });

    const bodyGeo = new THREE.BoxGeometry(1.4, 0.06, 0.5);
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    keyboardGroup.add(body);

    const keyGeo = new THREE.BoxGeometry(0.08, 0.03, 0.08);
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 14; col++) {
        const key = new THREE.Mesh(keyGeo, keyMat);
        key.position.set(-0.6 + col * 0.09, 0.04, -0.15 + row * 0.11);
        keyboardGroup.add(key);
      }
    }
    keyboardGroup.position.set(0, -1.1, 0.8);
    keyboardGroup.rotation.x = -0.1;
    this.scene.add(keyboardGroup);
  }

  createMouse() {
    const mouseGroup = new THREE.Group();
    const mouseMat = new THREE.MeshStandardMaterial({ color: 0xd4d0c8, roughness: 0.6 });
    const bodyGeo = new THREE.CapsuleGeometry(0.08, 0.12, 4, 8);
    const body = new THREE.Mesh(bodyGeo, mouseMat);
    body.rotation.x = Math.PI / 2;
    body.rotation.z = Math.PI / 2;
    body.scale.set(0.8, 0.5, 1);
    mouseGroup.add(body);
    mouseGroup.position.set(1, -1.12, 0.7);
    this.scene.add(mouseGroup);
  }

  onWindowResize() {
    if (!this.containerRef) return;
    const width = this.containerRef.nativeElement.clientWidth;
    const height = this.containerRef.nativeElement.clientHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
    this.cssRenderer.setSize(width, height);
  }

  animate = () => {
    this.rafId = requestAnimationFrame(this.animate);
    if (this.controls) this.controls.update();
    this.renderer.render(this.scene, this.camera);
    this.cssRenderer.render(this.scene, this.camera);
  }

  ngOnDestroy() {
    cancelAnimationFrame(this.rafId);
    if (this.controls) this.controls.dispose();
  }
}
