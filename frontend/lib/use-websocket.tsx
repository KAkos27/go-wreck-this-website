import { useRef } from "react";
import { Canvas, Path, TEvent } from "fabric";

export const useWebSocket = () => {
  const wsRef = useRef<WebSocket | null>(null);

  const initWebSocket = (canvas: Canvas) => {
    const webSocket = new WebSocket("ws://localhost:8080/ws");
    wsRef.current = webSocket;

    webSocket.onopen = () => console.log("connected");

    webSocket.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      const path = new Path(msg.path.path, msg.path);
      canvas.add(path);
      canvas.requestRenderAll();
    };

    const onPathCreated = (event: TEvent & { path: Path }) => {
      if (webSocket.readyState !== WebSocket.OPEN) return;
      webSocket.send(
        JSON.stringify({
          type: "draw",
          path: event.path.toObject(),
        }),
      );
    };

    canvas.on("path:created", onPathCreated);
  };

  return { initWebSocket, wsRef };
};
