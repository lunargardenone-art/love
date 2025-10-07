"use client"

import { useEffect } from "react"

export function AnimationClasses() {
  useEffect(() => {
    const script = document.createElement("script")
    script.textContent = `
      const random = (min, max) => min + Math.floor(Math.random() * (max - min + 1));

      const bezier = (cp, t) => {
        const [p0, p1, p2] = cp;
        return p0.mul(Math.pow(1 - t, 2)).add(p1.mul(2 * t * (1 - t))).add(p2.mul(t * t));
      };

      const inheart = (x, y, r) => {
        const nx = x / r;
        const ny = y / r;
        const nz = Math.pow(nx * nx + ny * ny - 1, 3) - nx * nx * ny * ny * ny;
        return nz < 0;
      };

      class Point {
        constructor(x = 0, y = 0) {
          this.x = x;
          this.y = y;
        }
        clone() { return new Point(this.x, this.y); }
        add(o) { return new Point(this.x + o.x, this.y + o.y); }
        sub(o) { return new Point(this.x - o.x, this.y - o.y); }
        div(n) { return new Point(this.x / n, this.y / n); }
        mul(n) { return new Point(this.x * n, this.y * n); }
      }

      class Heart {
        constructor() {
          this.points = [];
          for (let i = 10; i < 30; i += 0.2) {
            const t = i / Math.PI;
            const x = 16 * Math.sin(t) ** 3;
            const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
            this.points.push(new Point(x, y));
          }
          this.length = this.points.length;
        }
        get(i, scale = 1) { return this.points[i].mul(scale); }
      }

      class Seed {
        constructor(tree, point, scale = 1, color = "rgb(220, 20, 60)") {
          this.tree = tree;
          this.heart = { point, scale, color, figure: new Heart() };
          this.circle = { point, scale, color, radius: 5 };
        }

        draw = () => {
          this.drawHeart();
          this.drawText();
        };

        drawSimple = () => {
          this.drawHeart();
        };

        addPosition = (x, y) => {
          this.circle.point = this.circle.point.add(new Point(x, y));
        };

        canMove = () => this.circle.point.y < this.tree.height + 20;
        canScale = () => this.heart.scale > 0.2;

        move = (x, y) => {
          this.clear();
          this.drawCircle();
          this.addPosition(x, y);
        };

        scale = (scale) => {
          this.clear();
          this.drawCircle();
          this.drawHeart();
          this.heart.scale *= scale;
        };

        drawHeart = () => {
          const { ctx } = this.tree;
          const { point, color, scale } = this.heart;
          ctx.save();
          ctx.fillStyle = color;
          ctx.translate(point.x, point.y);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          for (let i = 0; i < this.heart.figure.length; i++) {
            const p = this.heart.figure.get(i, scale);
            ctx.lineTo(p.x, -p.y);
          }
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        };

        drawCircle = () => {
          const { ctx } = this.tree;
          const { point, color, scale, radius } = this.circle;
          ctx.save();
          ctx.fillStyle = color;
          ctx.translate(point.x, point.y);
          ctx.scale(scale, scale);
          ctx.beginPath();
          ctx.arc(0, 0, radius, 0, 2 * Math.PI);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        };

        drawText = () => {
          const { ctx } = this.tree;
          const { point, color, scale } = this.heart;
          ctx.save();
          
          // Desenhar fundo do botão
          ctx.fillStyle = "rgba(220, 20, 60, 0.9)";
          ctx.translate(point.x, point.y);
          ctx.scale(scale, scale);
          ctx.beginPath();
          ctx.roundRect(10, 5, 120, 35, 8);
          ctx.fill();
          
          // Desenhar borda
          ctx.strokeStyle = "rgb(180, 15, 45)";
          ctx.lineWidth = 2;
          ctx.stroke();
          
          // Desenhar texto
          ctx.fillStyle = "white";
          ctx.font = 'bold 14px "Arial", sans-serif';
          ctx.textAlign = "center";
          ctx.fillText("💕 Clique Aqui 💕", 70, 27);
          
          ctx.restore();
        };

        clear = () => {
          const { ctx } = this.tree;
          const { point, scale } = this.circle;
          const radius = 80;
          const w = radius * scale;
          const h = radius * scale;
          ctx.clearRect(point.x - w, point.y - h, 4 * w, 4 * h);
        };

        hover = (x, y) => {
          const { ctx } = this.tree;
          const pixel = ctx.getImageData(x, y, 1, 1);
          return pixel.data[3] > 0;
        };
      }

      class Footer {
        constructor(tree, width, height, speed = 2) {
          this.tree = tree;
          // Centraliza o tronco exatamente no meio do coração e da caixa
          // Centraliza o tronco no centro do canvas
          // Força o tronco a ir para a esquerda
          const deslocamento = tree.width * 0.18;
          this.point = new Point(tree.width / 2 - deslocamento, tree.height - height / 2);
          this.width = width;
          this.height = height;
          this.speed = speed;
          this.length = 0;
        }

        draw() {
          const ctx = this.tree.ctx;
          const { point, height, length, width, speed } = this;
          ctx.save();
          ctx.strokeStyle = "rgb(139, 69, 19)"; // Cor marrom para o galho
          ctx.lineWidth = height;
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.translate(point.x, point.y);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(length / 2, 0);
          ctx.lineTo(-length / 2, 0);
          ctx.stroke();
          ctx.restore();
          if (length < width) {
            this.length += speed;
          }
        }
      }

      class Branch {
        constructor(tree, point1, point2, point3, radius, length = 100, branchs = []) {
          this.tree = tree;
          this.point1 = point1;
          this.point2 = point2;
          this.point3 = point3;
          this.radius = radius;
          this.length = length;
          this.len = 0;
          this.t = 1 / (length - 1);
          this.branchs = branchs;
        }

        grow() {
          if (this.len <= this.length) {
            const p = bezier([this.point1, this.point2, this.point3], this.len * this.t);
            this.draw(p);
            this.len += 1;
            this.radius *= 0.97;
          } else {
            this.tree.removeBranch(this);
            this.tree.addBranches(this.branchs);
          }
        }

        draw(p) {
          const ctx = this.tree.ctx;
          ctx.save();
          ctx.beginPath();
          ctx.fillStyle = "rgb(139, 69, 19)"; // Cor marrom para os galhos
          ctx.shadowColor = "rgb(139, 69, 19)";
          ctx.shadowBlur = 2;
          ctx.moveTo(p.x, p.y);
          ctx.arc(p.x, p.y, this.radius, 0, Math.PI * 2);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      }

      class Bloom {
        constructor(tree, point, figure, color, alpha, angle, scale, place, speed) {
          this.tree = tree;
          this.point = point;
          this.color = color || \`rgb(\${random(200, 255)}, \${random(50, 150)}, \${random(100, 200)})\`;
          this.alpha = alpha || random(0.6, 1);
          this.angle = angle || random(0, 360);
          this.scale = scale || 0.1;
          this.place = place;
          this.speed = speed;
          this.figure = figure;
        }

        flower = () => {
          this.draw();
          this.scale += 0.1;
          if (this.scale > 1) {
            this.tree.removeBloom(this);
          }
        };

        draw = () => {
          const { ctx } = this.tree;
          const { figure } = this;
          ctx.save();
          ctx.fillStyle = this.color;
          ctx.globalAlpha = this.alpha;
          ctx.translate(this.point.x, this.point.y);
          ctx.scale(this.scale, this.scale);
          ctx.rotate(this.angle);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          for (let i = 0; i < this.figure.length; i++) {
            const p = this.figure.get(i);
            ctx.lineTo(p.x, -p.y);
          }
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        };

        jump = () => {
          if (this.point.x < -50 || this.point.y > this.tree.height + 50) {
            this.tree.removeBloom(this);
          } else {
            this.draw();
            
            // Movimento mais natural das pétalas
            this.point.x += Math.sin(this.angle * 0.01) * 2; // Movimento ondulante horizontal
            this.point.y += 3; // Velocidade de queda constante
            this.angle += 0.1; // Rotação das pétalas
            
            // Adicionar um pouco de aleatoriedade ao movimento
            this.point.x += (Math.random() - 0.5) * 1;
          }
        };
      }

      class Tree {
        constructor(canvas, width, height, opt = {}) {
          this.canvas = canvas;
          this.ctx = canvas.getContext("2d");
          this.width = width;
          this.height = height;
          this.opt = opt;
          this.record = {};
          this.initSeed();
          this.initFooter();
          this.initBranch();
          this.initBloom();
        }

        initSeed() {
          const { x = this.width / 2, y = this.height / 2, color = "rgb(220, 20, 60)", scale = 1 } = this.opt.seed || {};
          const point = new Point(x, y);
          this.seed = new Seed(this, point, scale, color);
        }

        initFooter() {
          const { width = this.width, height = 5, speed = 2 } = this.opt.footer || {};
          this.footer = new Footer(this, width, height, speed);
        }

        initBranch() {
          const branches = this.opt.branch || [];
          this.branches = [];
          this.addBranches(branches);
        }

        initBloom() {
          const { num = 900, width = this.width, height = this.height } = this.opt.bloom || {};
          const figure = this.seed.heart.figure;
          // Diminui o raio para não encostar nas bordas da caixa/div
          const r = Math.min(this.width, this.height) / 2.5;
          let cache = [];
          for (let i = 0; i < num; i++) {
            cache.push(this.createBloom(width, height, r, figure));
          }
          this.blooms = [];
          this.bloomsCache = cache;
        }

        addBranch(branch) { this.branches.push(branch); }
        
        addBranches(branches) {
          branches.forEach((branch) => {
            const [x1, y1, x2, y2, x3, y3, r, l, c] = branch;
            const p1 = new Point(x1, y1);
            const p2 = new Point(x2, y2);
            const p3 = new Point(x3, y3);
            this.addBranch(new Branch(this, p1, p2, p3, r, l, c));
          });
        }

        removeBranch(branch) { this.branches = this.branches.filter((b) => b !== branch); }
        canGrow() { return this.branches.length > 0; }
        grow() { this.branches.forEach((branch) => branch && branch.grow()); }
        addBloom(bloom) { this.blooms.push(bloom); }
        removeBloom(bloom) { this.blooms = this.blooms.filter((b) => b !== bloom); }

        createBloom(width, height, radius, figure, color, alpha, angle, scale, place, speed) {
          let x, y;
          while (true) {
            x = Math.random() * (width - 40) + 20;
            y = Math.random() * (height - 40) + 20;
            if (inheart(x - width / 2, height - (height - 40) / 2 - y, radius)) {
              return new Bloom(this, new Point(x, y), figure, color, alpha, angle, scale, place, speed);
            }
          }
        }

        canFlower() { return this.blooms.length > 0; }
        
        flower(num) {
          let blooms = this.bloomsCache.splice(0, num);
          blooms.forEach((bloom) => this.addBloom(bloom));
          this.blooms.forEach((bloom) => bloom.flower());
        }

        snapshot(k, x, y, width, height) {
          const image = this.ctx.getImageData(x, y, width, height);
          this.record[k] = { image, point: new Point(x, y), width, height };
        }

        move(k, x, y) {
          const ctx = this.ctx;
          const rec = this.record[k || "move"];
          let { point, image, speed = 10, width, height } = rec;
          let i = point.x + speed < x ? point.x + speed : x;
          let j = point.y + speed < y ? point.y + speed : y;
          ctx.save();
          ctx.clearRect(point.x, point.y, width, height);
          ctx.putImageData(image, i, j);
          ctx.restore();
          rec.point = new Point(i, j);
          rec.speed = speed * 0.95;
          if (rec.speed < 2) rec.speed = 2;
          return i < x || j < y;
        }

        jump() {
          const blooms = this.blooms;
          
          // Preservar a árvore desenhada
          const rec = this.record["p2"];
          if (rec) {
            this.ctx.clearRect(0, 0, this.width, this.height);
            this.ctx.putImageData(rec.image, rec.point.x, rec.point.y);
          }
          
          // Animar pétalas existentes
          if (blooms.length) {
            blooms.forEach((bloom) => bloom.jump());
          }
          
          // Adicionar novas pétalas ocasionalmente
          if (Math.random() < 0.3 && blooms.length < 15) {
            const bloomOpt = this.opt.bloom || {};
            const figure = this.seed.heart.figure;
            
            // Criar pétalas que caem da posição central da árvore
            const startX = (this.width / 2) + (Math.random() - 0.5) * 200; // Área da copa da árvore centralizada
            const startY = 100 + Math.random() * 50; // Topo da árvore
            
            this.blooms.push(
              new Bloom(
                this,
                new Point(startX, startY),
                figure,
                \`rgb(\${random(200, 255)}, \${random(50, 150)}, \${random(100, 200)})\`, // Cores mais suaves
                random(0.7, 1), // Transparência
                Math.random() * 360, // Ângulo inicial aleatório
                random(0.3, 0.8), // Tamanho das pétalas
                null,
                null
              )
            );
          }

          // Desenhar o footer
          this.footer.draw();
        }

        renderTree() {
          // Limpar o canvas
          this.ctx.clearRect(0, 0, this.width, this.height);
          
          // Desenhar o footer
          this.footer.draw();
          
          // Renderizar a árvore a partir do snapshot
          const rec = this.record["p2"];
          if (rec) {
            this.ctx.putImageData(rec.image, rec.point.x, rec.point.y);
          }
        }

        toDataURL(type) { return this.canvas.toDataURL(type); }
      }

      window.Point = Point;
      window.Tree = Tree;
      window.random = random;
      window.bezier = bezier;
    `
    document.head.appendChild(script)

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script)
      }
    }
  }, [])

  return null
}
