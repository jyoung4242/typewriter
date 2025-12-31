import { Color, EventEmitter, ExcaliburGraphicsContext, GameEvent, Graphic } from "excalibur";
import { drawText } from "canvas-txt";

export interface TypeWriterConfig {
  text: string;
  typeDelay: number;
  fontsize?: number;
  color?: Color;
  width: number;
  height: number;
}

interface TypeWriterEvents {
  typingComplete: TypingComplete;
  typingStart: TypingStart;
  letterTyped: LetterTyped;
}

export class TypingComplete extends GameEvent<TypeWriter> {
  constructor() {
    super();
  }
}

export class TypingStart extends GameEvent<TypeWriter> {
  constructor() {
    super();
  }
}

export class LetterTyped extends GameEvent<TypeWriter> {
  constructor() {
    super();
  }
}

export class TypeWriter extends Graphic {
  endStringText: string;
  currentStringText: string;
  stringIndex: number = 0;
  typeDelay: number;
  config: TypeWriterConfig;
  public events: EventEmitter<TypeWriterEvents> = new EventEmitter<TypeWriterEvents>();
  lastTimestamp = 0;
  cnv: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D | null;
  fontsize: number;
  isDone: boolean = false;
  color: Color;

  constructor(config: TypeWriterConfig) {
    super({
      width: config.width,
      height: config.height,
    });
    this.width = config.width;
    this.height = config.height;
    this.fontsize = config.fontsize || 12;
    this.endStringText = config.text;

    this.currentStringText = "";
    this.color = config.color || Color.White;
    this.typeDelay = config.typeDelay;
    this.config = config;

    //setup canvas
    this.cnv = document.createElement("canvas");
    this.cnv.width = this.width;
    this.cnv.height = this.height;
    this.ctx = this.cnv.getContext("2d");

    if (!this.ctx) {
      return;
    }
    this.ctx.fillStyle = this.color.toString();
    this.ctx.strokeStyle = this.color.toString();
  }

  clone(): Graphic {
    return new TypeWriter(this.config);
  }

  reset() {
    this.stringIndex = 0;
    this.currentStringText = "";
    this.lastTimestamp = 0;
    this.isDone = false;
  }

  protected _drawImage(ex: ExcaliburGraphicsContext, x: number, y: number): void {
    if (this.lastTimestamp === 0) {
      this.events.emit("typingStart", this);
    }
    let now = Date.now();
    let elapsed = now - this.lastTimestamp;
    if (!this.ctx) {
      return;
    }
    this.ctx.clearRect(0, 0, this.width, this.height);
    if (!this.isDone && elapsed > this.typeDelay) {
      this.lastTimestamp = now;
      this.events.emit("letterTyped", this);
      this.stringIndex++;
      if (this.stringIndex >= this.endStringText.length) {
        this.isDone = true;
        this.stringIndex = this.endStringText.length;
        this.currentStringText = this.endStringText;
        this.events.emit("typingComplete", this);
      } else {
        this.currentStringText = this.endStringText.slice(0, this.stringIndex);
      }
    }

    // draw image to ex

    drawText(this.ctx, this.currentStringText, {
      x: 0,
      y: 0,
      width: this.width,
      height: this.height,
      fontSize: this.fontsize,
      align: "center",
    });
    this.cnv.setAttribute("forceUpload", "true");
    ex.drawImage(this.cnv, x, y);
  }
}
