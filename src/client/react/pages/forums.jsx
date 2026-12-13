import { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

const socket = io();


const ForumsPage = () => {
    const [room, setRoom] = useState('');


    useEffect(() => {
        socket.emit('postRequestOpenRooms');
    }, [])


    return (<>
    </>);
}


window.onload = () => {
    const root = createRoot(document.getElementById('content'));
    root.render(<ForumsPage />);
}