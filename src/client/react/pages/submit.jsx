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
        <h1>Submissions</h1>
        {(user?.isPremium || userRuns.length < 3) ?
            (<form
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
            >
                <h2>Submit a Speedrun</h2>
                <p id='submitErr'>{submitErr || ''}</p>
                <label htmlFor='game'>Game: </label>
                <input id='game' type='text' name='game' placeholder='Game Name' />
                <label htmlFor='time'>Time: </label>
                <input id='time' type='text' name='time' placeholder='00:00.000' />
                <label htmlFor='video'>Video Link: </label>
                <input id='video' type='text' name='video' placeholder='Video Link' />
                <input type='submit' value='Submit' />
            </form>)
            : (<section id='maxSubs'>
                <h2>Maximum Submissions Reached</h2>
                <p>Upgrade to a premium account to submit more runs</p>
            </section>)
        }
        < section id='mySubmissions'>
            <h2>{user?.username}'s' Submissions</h2>
            <span id='loadErr'>{loadErr || ''}</span>
            <ul id='runs'>
                {userRuns?.map((run) => <li><SpeedrunTile key={(run._id)} run={run} /></li>)}
            </ul>
        </section >
    </>);
}


window.onload = () => {
    const root = createRoot(document.getElementById('content'));
    root.render(<SubmitPage />);
};
