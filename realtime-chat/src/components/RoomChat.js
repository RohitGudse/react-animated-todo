import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, addDoc, onSnapshot, query, orderBy } from "firebase/firestore";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";

export default function ChatRoom({ room }) {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const q = query(collection(db, room), orderBy("time"));
    const unsub = onSnapshot(q, snap => {
      setMessages(snap.docs.map(d => d.data()));
    });

    return () => unsub();
  }, [room]);

  const sendMessage = async (text) => {
    await addDoc(collection(db, room), {
      text,
      time: Date.now()
    });
  };

  return (
    <>
      <h2>{room} room</h2>
      <MessageList messages={messages} />
      <MessageInput sendMessage={sendMessage} />
    </>
  );
}
