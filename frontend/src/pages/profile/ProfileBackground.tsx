import { useEffect } from "react";

declare const p5: any;

const ProfileBackground: React.FC = () => {
  useEffect(() => {
    const sketch = (p: any) => {
      class Particle {
        pos: any;
        vel: any;
        acc: any;
        size: number;
        maxSpeed: number;
        constructor(x: number, y: number) {
          this.pos = p.createVector(x, y);
          this.vel = p5.Vector.random2D().mult(0.5);;
          this.acc = p.createVector(0, 0);
          this.size = p.random(5, 15);
          this.maxSpeed = 1; // if we want to change the speed
        }

        update() {
          this.vel.add(this.acc);
          this.vel.limit(this.maxSpeed);
          this.pos.add(this.vel);
          this.acc.mult(0);
        }

        applyForce(force: any) {
          this.acc.add(force);
        }

        show() {
          p.noStroke();
          p.fill(255, 150);
          p.circle(this.pos.x, this.pos.y, this.size);
        }

        edges() {
          if (this.pos.x < 0 || this.pos.x > p.width) this.vel.x *= -1;
          if (this.pos.y < 0 || this.pos.y > p.height) this.vel.y *= -1;
        }

        reactToMouse(mx: number, my: number) {
          const mousePos = p.createVector(mx, my);
          const dir = p5.Vector.sub(this.pos, mousePos);
          const distance = dir.mag();
          const maxDist = 100;
          if (distance < maxDist) {
            dir.normalize();
            const forceMagnitude = p.map(distance, 0, maxDist, 5, 0);
            dir.mult(forceMagnitude);
            this.applyForce(dir);
          }
        }
      }

      const particles: Particle[] = [];
      const numParticles = 150; // if we want more links between dots
      const connectionDistance = 150; // if we want more links between dots

      p.setup = () => {
  const canvasWidth = Math.max(p.windowWidth, document.body.scrollWidth);
  const canvasHeight = Math.max(p.windowHeight, document.body.scrollHeight);
  p.createCanvas(canvasWidth, canvasHeight).parent("p5-canvas");

  for (let i = 0; i < numParticles; i++) {
    particles.push(new Particle(p.random(p.width), p.random(p.height)));
  }
      };

      p.draw = () => {
        for (let y = 0; y < p.height; y++) {
		  let inter = p.map(y, 0, p.height, 0, 1);
		  let c = p.lerpColor(
		    p.color(70, 63, 160),   // up
		    p.color(160, 0, 180),   // down
		    inter
		  );
		  p.stroke(c);
		  p.line(0, y, p.width, y);
		}
        p.strokeWeight(1);
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const distBetween = p.dist(
              particles[i].pos.x,
              particles[i].pos.y,
              particles[j].pos.x,
              particles[j].pos.y
            );
            if (distBetween < connectionDistance) {
              const alpha = p.map(distBetween, 0, connectionDistance, 255, 0);
              p.stroke(255, alpha * 0.3);
              p.line(
                particles[i].pos.x,
                particles[i].pos.y,
                particles[j].pos.x,
                particles[j].pos.y
              );
            }
          }
        }

        for (const particle of particles) {
          particle.reactToMouse(p.mouseX, p.mouseY);
          particle.update();
          particle.edges();
          particle.show();
        }
      };

      p.windowResized = () => {
        const canvasWidth = Math.max(p.windowWidth, document.body.scrollWidth);
		const canvasHeight = Math.max(p.windowHeight, document.body.scrollHeight);
		p.resizeCanvas(canvasWidth, canvasHeight);
      };
    };

    new p5(sketch);
  }, []);

  return <div id="p5-canvas" />;
};

export default ProfileBackground;
