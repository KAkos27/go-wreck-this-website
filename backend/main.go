package main

import (
	"fmt"
	"log"
	"net/http"
	"sync"
	"time"

	"github.com/gorilla/websocket"
)

const RESET_TIME = 15 * time.Second

var upgrader = websocket.Upgrader{
	CheckOrigin: func(r *http.Request) bool {
		return true
	},
}

var (
	clients = make(map[*websocket.Conn]bool)
	timer   = time.NewTimer(RESET_TIME)
	history [][]byte
	mutex   sync.Mutex
)

func resetHistory() {
	for {
		<-timer.C
		mutex.Lock()
		history = history[:0]
		mutex.Unlock()
		timer.Reset(RESET_TIME)
	}
}

func handleWS(w http.ResponseWriter, r *http.Request) {
	conn, err := upgrader.Upgrade(w, r, nil)
	if err != nil {
		log.Println("upgrade error:", err)
		return
	}
	defer conn.Close()

	mutex.Lock()
	clients[conn] = true
	for _, msg := range history {
		conn.WriteMessage(websocket.TextMessage, msg)
	}
	mutex.Unlock()

	for {
		_, msg, err := conn.ReadMessage()
		if err != nil {
			log.Printf("[DISCONNECT] %s", conn.RemoteAddr())
			mutex.Lock()
			delete(clients, conn)
			mutex.Unlock()
			break
		}

		mutex.Lock()
		history = append(history, msg)
		for client := range clients {
			if client != conn {
				client.WriteMessage(websocket.TextMessage, msg)
			}
		}
		mutex.Unlock()
	}
}

func main() {
	go resetHistory()
	http.HandleFunc("/ws", handleWS)
	fmt.Println("listening on :8080")
	http.ListenAndServe(":8080", nil)
}
