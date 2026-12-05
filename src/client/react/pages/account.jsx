import { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';


const AccountPage = () => {
    const [user, setUser] = useState()
    const [reload, setReload] = useState(false);

    useEffect(() => {
        fetch('/userAccount').then((res) => res.json()).then((json) => setUser(json));
    }, [reload])

    return (<>
        <h1>Hello, {user?.username}</h1>
        <form>
            <h2>Change Username</h2>
        </form>
        <section id='premiumUpgrade'>
            <h2>Upgrade to Premium!</h2>
            <p>Get </p>
        </section>
    </>);
};


window.onload = () => {
    const root = createRoot(document.getElementById('content'));
    root.render(<AccountPage />);
};
