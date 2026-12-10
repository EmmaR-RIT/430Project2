import { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

import { sendPost } from '../../utils';


const PremiumPanel = (props) => {
    const [error, setError] = useState('');

    if (!props.isPremium) return (
        <section id='premiumUpgrade'>
            <h2>Upgrade to Premium!</h2>
            <h3>Get extra account benefits:</h3>
            <ul>
                <li>Unlimited speedrun uploads</li>
                <li>Create forum posts</li>
            </ul>
            <button onClick={() => {
                setError('');
                sendPost('/upgradeUser', {}, () => setError('Server error; please try again later. You may need to log out and log back in.'), () => props.setReload(!props.reload));
            }}>
                Upgrade
            </button>
            <p>{error}</p>
        </section>
    );
    else return (<section id='premiumUser'>
        <h2>You are a Premium Member!</h2>
        <p>Thank you for being a premium member</p>
    </section>);
}


const AccountPage = () => {
    const [user, setUser] = useState()
    const [reload, setReload] = useState(false);
    const [usernameError, setUNError] = useState('');
    const [passwordError, setPWError] = useState('');

    useEffect(() => {
        fetch('/userAccount', { headers: { 'Accept': 'application/json' } }).then((res) => res.json()).then((json) => setUser(json));
    }, [reload])

    return (<>
        <h1>Hello, {user?.username}</h1>

        <form id='changeUsername'
            name='changeUsername'
            onSubmit={(e) => {
                e.preventDefault();
                setUNError('');

                const user1 = e.target.querySelector('#user1').value;
                const user2 = e.target.querySelector('#user2').value;

                if (!user1 || !user2) setUNError('Both fields need to be filled');
                else if (user1 !== user2) setUNError('Both fields need to match');
                else sendPost(e.target.action, { user1, user2 }, (err) => { setUNError(err); setReload(!reload); }, () => window.location.reload());

                return false;
            }}
            action='/changeUsername'
            method='POST'
        >
            <h2>Change Username</h2>
            <span>You will be required to log back in</span>
            <label htmlFor='user1'>New Username: </label>
            <input id='user1' type='text' name='user1' placeholder='username' />
            <label htmlFor='user2'>Retype Username: </label>
            <input id='user2' type='text' name='user2' placeholder=' retype username' />
            <input type='submit' value='Change Username' />
            <p>{usernameError}</p>
        </form>

        <form id='changePassword'
            name='changePassword'
            onSubmit={(e) => {
                e.preventDefault();
                setPWError('');

                const pass1 = e.target.querySelector('#pass1').value;
                const pass2 = e.target.querySelector('#pass2').value;

                if (!pass1 || !pass2) setPWError('Both fields need to be filled');
                else if (pass1 !== pass2) setPWError('Both fields need to match');
                else sendPost(e.target.action, { pass1, pass2 }, (err) => { setPWError(err); setReload(!reload); }, () => window.location.reload());

                return false;
            }}
            action='/changePassword'
            method='POST'
        >
            <h2>Change Password</h2>
            <span>You will be required to log back in</span>
            <label htmlFor='pass1'>New Password: </label>
            <input id='pass1' type='password' name='pass1' placeholder='password' />
            <label htmlFor='pass2'>Retype Password: </label>
            <input id='pass2' type='password' name='pass2' placeholder=' retype password' />
            <input type='submit' value='Change Password' />
            <p>{passwordError}</p>
        </form>

        <PremiumPanel isPremium={user?.isPremium} reload={reload} setReload={setReload} />
    </>);
};


window.onload = () => {
    const root = createRoot(document.getElementById('content'));
    root.render(<AccountPage />);
};
