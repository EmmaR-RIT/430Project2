import { createRoot } from 'react-dom/client';
import { useEffect, useState } from 'react';

import SpeedrunTile from '../components/SpeedrunTile.jsx';

import { sendPost } from '../../utils';


const SubmitPage = () => {
    const [user, setUser] = useState();
    const [userRuns, setUserRuns] = useState([]);
    const [loadErr, setLoadErr] = useState();
    const [submitErr, setSubmitErr] = useState();
    const [reload, setReload] = useState(false);

    useEffect(() => {
        fetch('/userAccount', { headers: { 'Accept': 'application/json' } }).then((res) => res.json()).then((json) => {
            setUser(json);
            if (user?.username) {
                fetch(`/getRunsByUser?q=${user.username}`, { headers: { 'Accept': 'application/json' } })
                    .then((res) => res.json()).then((json) => {
                        if (json.error) setLoadErr(json.error);
                        else setUserRuns(json);
                    });
            }
            else setReload(!reload);
        });
    }, [reload])
    return (<>
        <div className='hero'>
            <div className='hero-body'>
                <h1 className='title'>Submissions</h1>
                <h2 className='subtitle'>{(user?.isPremium || userRuns.length < 3) ? 'Submit a Speedrun' : 'Maximum Submissions Reached'}</h2>
                {(user?.isPremium || userRuns.length < 3) ? '' : <p>Upgrade to a premium account to submit more runs</p>}
            </div>
        </div>
        {(user?.isPremium || userRuns.length < 3) ?
            (<div className='section is-small'>
                <form
                    id='runSubmission'
                    name='runSubmission'
                    onSubmit={(e) => {
                        e.preventDefault();
                        setSubmitErr('');

                        const game = e.target.querySelector('#game').value;
                        const time = e.target.querySelector('#time').value;
                        const videoLink = e.target.querySelector('#video').value;

                        if (!game || !time || !videoLink) setSubmitErr('Missing one or more fields');
                        else sendPost(e.target.action, { user: user.username, game, time, videoLink, owner: user._id }, (err) => { setSubmitErr(err) });

                        setReload(!reload);
                        return false;
                    }}
                    action='/submitRun'
                    method='POST'
                    className='box navbar'
                >
                    <div className='navbar-item'>
                        <label className='label' htmlFor='game'>Game: </label>
                        <div className='control'><input className='input' id='game' type='text' name='game' placeholder='Game Name' /></div>
                    </div>
                    <div className='navbar-item'>
                        <label className='label' htmlFor='time'>Time: </label>
                        <div className='control'><input className='input' id='time' type='text' name='time' placeholder='00:00.000' /></div>
                    </div>
                    <div className='navbar-item'>
                        <label className='label' htmlFor='video'>Video Link: </label>
                        <div className='control'><input className='input' id='video' type='text' name='video' placeholder='Video Link' /></div>
                    </div>
                    <input className=' navbar-item button is-link is-light' type='submit' value='Submit' />
                </form>
                <p className='help is-danger' id='submitErr'>{submitErr || ''}</p>
            </div>)
            : ''
        }
        <section className='section is-small'>
            <h2 className='title'>{user?.username}'s' Submissions</h2>
            <span className='help is-danger' id='loadErr'>{loadErr || ''}</span>
            <ul className='grid is-gap-6' id='runs'>
                {userRuns?.map((run) => <li className='cell'><SpeedrunTile key={(run._id)} run={run} /></li>)}
            </ul>
        </section >
    </>);
}


window.onload = () => {
    const root = createRoot(document.getElementById('content'));
    root.render(<SubmitPage />);
};
