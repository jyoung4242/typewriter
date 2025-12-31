// main.ts
import "./style.css";

import { UI } from "@peasy-lib/peasy-ui";
import { Engine, DisplayMode, Actor, Color } from "excalibur";
import { model, template } from "./UI/UI";
import { TypeWriter, TypeWriterConfig } from "./UI/typewriter";

await UI.create(document.body, model, template).attached;

const game = new Engine({
  width: 800, // the width of the canvas
  height: 600, // the height of the canvas
  canvasElementId: "cnv", // the DOM canvas element ID, if you are providing your own
  displayMode: DisplayMode.Fixed, // the display mode
  pixelArt: true,
});

await game.start();

let config: TypeWriterConfig = {
  text: "Player one enters the dungeon, draws a card, rolls the dice, and waits as enemies close in.",
  typeDelay: 100,
  fontsize: 32,
  color: Color.White,
  width: 600,
  height: 200,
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
    (this.graphics.current as TypeWriter).events.on("typingComplete", () => {
      console.log("All Done");
    });
    (this.graphics.current as TypeWriter).events.on("typingStart", () => {
      console.log("Started");
    });
    (this.graphics.current as TypeWriter).events.on("letterTyped", () => {
      console.log("Letter Typed");
    });
  }
}
game.add(new TestActor());
