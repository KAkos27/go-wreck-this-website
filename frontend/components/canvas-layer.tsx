"use client";

import { useEffect, useRef } from "react";
import { Canvas, Rect, Circle, FabricObject, PencilBrush, util } from "fabric";
import "./canvas-layer.css";

const WS_URL = "ws://localhost:8080/ws";

const genId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

const toObj = (obj: FabricObject) => obj.toObject(["id"]);

const CanvasLayer = () => {
  const canvasRef = useRef<Canvas | null>(null);
  const elRef = useRef<HTMLCanvasElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const wsRef = useRef<WebSocket | null>(null);

  const send = (type: string, payload: object) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ type, payload }));
    }
  };

  useEffect(() => {
    if (!elRef.current || !overlayRef.current) return;

    const ws = new WebSocket(WS_URL);
    wsRef.current = ws;

    const w = overlayRef.current.offsetWidth;
    const h = overlayRef.current.offsetHeight;

    const c = new Canvas(elRef.current, {
      height: h,
      width: w,
      backgroundColor: "transparent",
    });

    FabricObject.prototype.transparentCorners = false;
    FabricObject.prototype.cornerColor = "#2BEBC8";
    FabricObject.prototype.cornerStyle = "rect";
    FabricObject.prototype.backgroundColor = "#2BEBC8";
    FabricObject.prototype.cornerStrokeColor = "#2BEBC8";
    FabricObject.prototype.cornerSize = 6;

    canvasRef.current = c;

    ws.onmessage = async (e) => {
      const { type, payload } = JSON.parse(e.data) as {
        type: string;
        payload: Record<string, unknown> & { id?: string };
      };

      switch (type) {
        case "object:added":
        case "path:created": {
          const objs = await util.enlivenObjects([payload]);
          const obj = objs[0] as FabricObject | undefined;
          if (obj) {
            c.add(obj);
            c.requestRenderAll();
          }
          break;
        }
        case "object:modified": {
          const target = c.getObjects().find((o) => (o as any).id === payload.id);
          if (target) {
            target.set(payload as any);
            target.setCoords();
            c.requestRenderAll();
          }
          break;
        }
        case "object:removed": {
          const target = c.getObjects().find((o) => (o as any).id === payload.id);
          if (target) {
            c.remove(target);
            c.requestRenderAll();
          }
          break;
        }
      }
    };

    c.on("object:modified", (e) => {
      send("object:modified", toObj(e.target));
    });

    c.on("object:removed", (e) => {
      send("object:removed", toObj(e.target));
    });

    c.on("path:created", (e) => {
      const path = (e as any).path as FabricObject;
      (path as any).id = genId();
      send("path:created", toObj(path));
    });

    const upperEl = c.upperCanvasEl;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      window.scrollBy(e.deltaX, e.deltaY);
    };
    upperEl.addEventListener("wheel", onWheel, { capture: true, passive: false });

    const handleResize = () => {
      if (!overlayRef.current) return;
      c.setDimensions({
        width: overlayRef.current.offsetWidth,
        height: overlayRef.current.offsetHeight,
      });
      c.requestRenderAll();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      upperEl.removeEventListener("wheel", onWheel, { capture: true });
      window.removeEventListener("resize", handleResize);
      ws.close();
      c.dispose();
      canvasRef.current = null;
      wsRef.current = null;
    };
  }, []);

  const addCircle = () => {
    const obj = new Circle({ radius: 100, stroke: "#2BEBC8", fill: "#2BEBC8" });
    (obj as any).id = genId();
    canvasRef.current?.add(obj);
    canvasRef.current?.requestRenderAll();
    send("object:added", toObj(obj));
  };

  const addRect = () => {
    const obj = new Rect({ height: 280, width: 200, stroke: "#2BEBC8", fill: "#2BEBC8" });
    (obj as any).id = genId();
    canvasRef.current?.add(obj);
    canvasRef.current?.requestRenderAll();
    send("object:added", toObj(obj));
  };

  const enableDrawing = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.freeDrawingBrush = new PencilBrush(canvas);
    canvas.freeDrawingBrush.color = "#2BEBC8";
    canvas.freeDrawingBrush.width = 8;
    canvas.isDrawingMode = true;
  };

  const disableDrawing = () => {
    if (!canvasRef.current) return;
    canvasRef.current.isDrawingMode = false;
  };

  return (
    <>
      <div className="canvas-overlay" ref={overlayRef}>
        <canvas ref={elRef} />
      </div>
      <div className="canvas-toolbar">
        <button onClick={addRect}>Rectangle</button>
        <button onClick={addCircle}>Circle</button>
        <button onClick={enableDrawing}>✏️ Draw</button>
        <button onClick={disableDrawing}>Disable Drawing</button>
      </div>
    </>
  );
};

export default CanvasLayer;
