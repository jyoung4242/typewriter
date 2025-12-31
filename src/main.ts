// main.ts
import "./style.css";

import { UI } from "@peasy-lib/peasy-ui";
import { Engine, DisplayMode, Actor, Color } from "excalibur";
import { model, template } from "./UI/UI";
import { LetterTyped, TypeWriter, TypeWriterConfig, TypingComplete, CanvasTextConfig } from "./UI/typewriter";

await UI.create(document.body, model, template).attached;

const game = new Engine({
  width: 800, // the width of the canvas
  height: 600, // the height of the canvas
  canvasElementId: "cnv", // the DOM canvas element ID, if you are providing your own
  displayMode: DisplayMode.Fixed, // the display mode
  pixelArt: true,
});

await game.start();

let textConfig: CanvasTextConfig = {
  x: 0,
  y: 0,
  font: "Arial",
  fontSize: 36,
  align: "left",
  vAlign: "middle",
  width: 600,
  height: 200,
};

let config: TypeWriterConfig = {
  text: "Player one enters the dungeon, draws a card, rolls the dice, and waits as enemies close in.",
  typeDelay: 75,
  color: Color.White,
  textConfig,
};

class TestActor extends Actor {
  constructor() {
    super({
      pos: game.screen.center,
      width: 600,
      height: 200,
      color: Color.Transparent,
    });

    this.graphics.use(new TypeWriter(config));
  }

  onInitialize() {
    (this.graphics.current as TypeWriter).events.on("typingComplete", (e: TypingComplete) => {
      console.log("Typing Complete: ", e);
    });
    (this.graphics.current as TypeWriter).events.on("typingStart", () => {
      console.log("Started");
    });
    (this.graphics.current as TypeWriter).events.on("letterTyped", (e: LetterTyped) => {
      console.log("Letter Typed: ", e);
    });

    this.on("pointerup", () => (this.graphics.current as TypeWriter).finish());
  }
}
game.add(new TestActor());
