import { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

import { sendPost } from '../../utils';


const AccountPage = () => {
    const [user, setUser] = useState();
    const [reload, setReload] = useState(false);
    const [usernameError, setUNError] = useState('');
    const [passwordError, setPWError] = useState('');
    const [premError, setPremError] = useState('');

    useEffect(() => {
        fetch('/userAccount', { headers: { 'Accept': 'application/json' } }).then((res) => res.json()).then((json) => setUser(json));
    }, [reload])

    return (<>
        <div className='hero'><div className='hero-body'><h1 className='title'>Hello, {user?.username}</h1></div></div>

        <div className='columns section is-small'>
            <div className='column is-two-thirds section is-small box'>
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
                    <h2 className='title'>Change Username</h2>
                    <span className='help'>You will be required to log back in</span>
                    <div className='navbar'>
                        <div className='navbar-item'>
                            <label className='label' htmlFor='user1'>New Username: </label>
                            <div className='control'><input className='input' id='user1' type='text' name='user1' placeholder='username' /></div>
                        </div>
                        <div className='navbar-item'>
                            <label className='label' htmlFor='user2'>Retype Username: </label>
                            <div className='control'><input className='input' id='user2' type='text' name='user2' placeholder=' retype username' /></div>
                        </div>
                        <input className='button is-link is-light navbar-item' type='submit' value='Change Username' />
                    </div>
                    <p className='help is-danger'>{usernameError}</p>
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
                    <h2 className='title'>Change Password</h2>
                    <span className='help'>You will be required to log back in</span>
                   <div className='navbar'>
                        <div className='navbar-item'>
                            <label className='label' htmlFor='pass1'>New Password: </label>
                            <div className='control'><input className='input' id='pass1' type='password' name='pass1' placeholder='password' /></div>
                        </div>
                        <div className='navbar-item'>
                            <label className='label' htmlFor='pass2'>Retype Password: </label>
                            <div className='control'><input className='input' id='pass2' type='password' name='pass2' placeholder=' retype password' /></div>
                        </div>
                        <input className='button is-link is-light navbar-item' type='submit' value='Change Password' />
                   </div>
                    <p className='help is-danger'>{passwordError}</p>
                </form>
            </div>
            <div className='column section is-small'>
                {(!user?.isPremium) ?
                    (<section className='hero' id='premiumUpgrade'>
                        <div className='hero-body'>
                            <h2 className='title'>Upgrade to Premium!</h2>
                            <h3 className='subtitle'>Get extra account benefits for only $1.99 a month:</h3>
                            <ul>
                                <li> - Unlimited speedrun uploads</li>
                                <li> - Create discussion posts</li>
                            </ul>
                        </div>
                        <button className='button is-success' onClick={() => {
                            setPremError('');
                            sendPost('/upgradeUser', {}, () => setPremError('Server error; please try again later. You may need to log out and log back in.'), () => setReload(!reload));
                        }}>
                            Upgrade
                        </button>
                        <p>{premError}</p>
                    </section>)
                    :
                    (<section className='hero' id='premiumUser'>
                        <div className='hero-body'>
                            <h2 className='title'>You are a Premium Member!</h2>
                            <p className='subtitle'>Thank you for being a premium member</p>
                        </div>
                        <button className='button is-danger' onClick={() => {
                            setPremError('');
                            sendPost('/cancelPremium', {}, () => setPremError('Server error; please try again later. You may need to log out and log back in.'), () => setReload(!reload));
                        }}>
                            Cancel Subscription
                        </button>
                    </section>)
                }
            </div>
        </div>
        <div className='section is-small'><a className='button is-warning' href='/logout' id='logoutButton'>Log Out</a></div>
    </>);
};


window.onload = () => {
    const root = createRoot(document.getElementById('content'));
    root.render(<AccountPage />);
};
