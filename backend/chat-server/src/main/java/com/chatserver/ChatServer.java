package com.chatserver;

import org.glassfish.tyrus.server.Server;

public class ChatServer {
    public static void main(String[] args) {
        Server server = new Server("0.0.0.0", 8080, "/ws", null, ChatEndpoint.class);//0.0.0.0
        try {
            server.start();
            System.out.println("🚀 Chat server started at ws://localhost:8080/ws/chat");
            Thread.currentThread().join();
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            server.stop();
        }
    }
}
