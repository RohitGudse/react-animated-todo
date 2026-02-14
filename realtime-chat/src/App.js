import { useState } from "react";
import ChatRoom from "./components/ChatRoom";
import RoomList from "./components/RoomList";
import Header from "./ui/Header";

export default function App() {
  const [room, setRoom] = useState("general");

  return (
    <>
      <Header />
      <RoomList setRoom={setRoom} />
      <ChatRoom room={room} />
    </>
  );
}
