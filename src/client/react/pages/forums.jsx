import { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

const socket = io();


const ForumsPage = () => {
    const [user, setUser] = useState();
    const [roomsList, setRoomsList] = useState([]);
    const [room, setRoom] = useState('');
    const [reloadRooms, setReloadRooms] = useState(false);
    const [messages, setMessages] = useState([]);


    const appendMessage = (message) => { setMessages([...messages, message]); };


    useEffect(() => {
        fetch('/userAccount', { headers: { 'Accept': 'application/json' } }).then((res) => res.json()).then((json) => setUser(json));

        socket.on('sendOpenRooms', (rooms) => {
            setRoomsList(JSON.parse(rooms));
        });

        socket.on('getMessage', (user, text) => { console.log(user, text); appendMessage({ user, text }) });
    }, []);


    useEffect(() => {
        socket.emit('requestOpenRooms');
    }, [reloadRooms]);

    useEffect(() => {
        socket.emit('joinRoom', room);
    }, [room]);


    return (<>
        <div className='hero'><div className='hero-body'><h1 className='title'>Discussions</h1></div></div>
        <div className='section is-small columns'>
            <section className='column is-two-thirds' id='currentRoom'>
                <h2 className='title'>{room || 'Join a discussion to chat!'}</h2>
                <ul className='section'>
                    {messages?.map((message) => { return <li>{message.user}: {message.text}</li>; })}
                </ul>
                {room ?
                    <form className='box columns' onSubmit={(e) => {
                        e.preventDefault();
                        socket.emit('sendMessage', room, user.username, e.target.querySelector('#message').value);
                        e.target.querySelector('#message').value = '';
                        return false;
                    }}>
                        <input className=' column input' id='message' type='text' name='message' placeholder='Type here to send a message' />
                        <input className=' column is-one-fifth button is-success' type='submit' value='Send' />
                    </form>
                    : ''}
            </section>
            <section className='column' id='discussionList'>
                <section className='section'>
                    <h2 className='title'>Active Discussions</h2>
                    <ul className='section is-small navbar'>
                        {roomsList?.map((elem) => { return elem ? <div className='column'><li className='button is-large' key={elem}><button onClick={() => { socket.emit('leaveRoom', room); setRoom(elem); }}>{elem}</button></li></div> : '' })}
                    </ul>
                    {user?.isPremium ?
                        <form onSubmit={(e) => {
                            e.preventDefault();
                            const newRoom = e.target.querySelector('#newRoom').value;
                            socket.emit('createRoom', newRoom);
                            socket.emit('leaveRoom', room);
                            setRoom(newRoom);
                            e.target.querySelector('#newRoom').value = '';
                            setReloadRooms(!reloadRooms);
                            return false;
                        }}>
                            <label className='label' htmlFor='newRoom'>Create a new discussion</label>
                            <div className='control'><input className='input' id='newRoom' type='text' name='newRoom' placeholder='Discussion name' /></div>
                            <input className='button is-success' type='submit' value='Create' />
                        </form>
                        : <span className='help'>Become a premium member to create discussions</span>}
                </section>
                <div className='section'>
                    <h3 className='subtitle'>About Discussions</h3>
                    <p>
                        Discussions are live chat rooms that exist while people are in them chatting.
                        They are places to hang out and discuss topics related to games and speedrunning, and conclude when
                        everyone leaves, like a conversation.
                    </p>
                </div>
            </section>
        </div>
    </>);
}


window.onload = () => {
    const root = createRoot(document.getElementById('content'));
    root.render(<ForumsPage />);
}