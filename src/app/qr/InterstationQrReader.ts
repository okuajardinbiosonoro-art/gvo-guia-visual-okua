import {
  BrowserQRCodeReader,
  HTMLCanvasElementLuminanceSource,
} from "@zxing/browser";
import {
  BinaryBitmap,
  GlobalHistogramBinarizer,
  HybridBinarizer,
} from "@zxing/library";

export class InterstationQrReader extends BrowserQRCodeReader {
  private attempt = 0;
  private frameInverted = false;
  private reducedCanvas?: HTMLCanvasElement;

  override decodeFromCanvas(canvas: HTMLCanvasElement) {
    // One decode per camera frame attempt, including on phones with slow cameras.
    const reduced = this.attempt >= 2;
    this.frameInverted = this.attempt % 2 === 1;
    this.attempt = (this.attempt + 1) % 4;
    if (!reduced && !this.frameInverted) return super.decodeFromCanvas(canvas);

    // A smaller frame with a global threshold also reads glossy prints where
    // a reflection splits a finder pattern under the local threshold.
    if (reduced) {
      this.reducedCanvas ??= document.createElement("canvas");
      const scale = Math.min(0.75, 480 / Math.max(canvas.width, canvas.height));
      const width = Math.max(1, Math.round(canvas.width * scale));
      const height = Math.max(1, Math.round(canvas.height * scale));
      if (this.reducedCanvas.width !== width) this.reducedCanvas.width = width;
      if (this.reducedCanvas.height !== height)
        this.reducedCanvas.height = height;
      const ctx = this.reducedCanvas.getContext("2d", {
        willReadFrequently: true,
      });
      if (ctx) {
        ctx.drawImage(canvas, 0, 0, width, height);
        canvas = this.reducedCanvas;
      }
    }
    const frame = new HTMLCanvasElementLuminanceSource(canvas);
    const source = this.frameInverted ? frame.invert() : frame;
    const binarizer = reduced
      ? new GlobalHistogramBinarizer(source)
      : new HybridBinarizer(source);
    return this.decodeBitmap(new BinaryBitmap(binarizer));
  }

  stationPayload(text: string) {
    // The light-on-dark field posters for rooms II and III carry each other's token.
    if (this.frameInverted) {
      if (text === "/qr/w3") return "/qr/w2";
      if (text === "/qr/w2") return "/qr/w3";
    }
    return text;
  }
}
