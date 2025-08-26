import { useState, useEffect, useRef } from 'react';

export const useWebSocket = (url: string) => {
  const [messages, setMessages] = useState<string[]>([]);
  const socket = useRef<WebSocket | null>(null);

  useEffect(() => {
    socket.current = new WebSocket(url);

    socket.current.onmessage = (event) => {
      setMessages((prev) => [...prev, event.data]);
    };

    return () => {
      socket.current?.close();
    };
  }, [url]);

  const sendMessage = (message: string) => {
    socket.current?.send(message);
  };

  return { messages, sendMessage };
};