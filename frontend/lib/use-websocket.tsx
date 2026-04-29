import { useRef } from "react";
import { Canvas, Path, TEvent } from "fabric";

export const useWebSocket = () => {
  const wsRef = useRef<WebSocket | null>(null);

  const initWebSocket = (canvas: Canvas) => {
    const ws = new WebSocket("ws://localhost:8080/ws");
    wsRef.current = ws;

    ws.onopen = () => console.log("connected");

    ws.onmessage = (e) => {
      const msg = JSON.parse(e.data);
      // if (msg.type === "draw") {
      const path = new Path(msg.path.path, msg.path);
      canvas.add(path);
      canvas.requestRenderAll();
      // }
    };

    const onPathCreated = (e: TEvent & { path: Path }) => {
      if (ws.readyState !== WebSocket.OPEN) return;
      ws.send(
        JSON.stringify({
          type: "draw",
          path: e.path.toObject(),
        }),
      );
    };

    canvas.on("path:created", onPathCreated);
  };

  return { initWebSocket, wsRef };
};
