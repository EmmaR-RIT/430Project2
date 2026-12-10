import { createRoot } from 'react-dom/client';
import { useEffect, useState } from 'react';

import SpeedrunTile from '../components/SpeedrunTile.jsx';


const RunSearchForm = ({ title, action, setRuns, setLoadErr }) => {
    return (<form
        id={title}
        name={title}
        onSubmit={(e) => {
            e.preventDefault();
            const query = e.target.querySelector('#query').value
            if (query) {
                setLoadErr('');
                fetch(`${e.target.action}?q=${query}`, { headers: { 'Accept': 'application/json' } })
                    .then((res) => res.json()).then((json) => {
                        if (json.error) setLoadErr(json.error);
                        setRuns(json.runs);
                    });
            }
            return false;
        }}
        action={action}
        method='GET'
    >
        <label htmlFor='query'>{title}: </label>
        <input id='query' type='text' name='query' placeholder={title} />
        <input type='submit' value='Search' />
    </form>);
}


const HomePage = () => {
    const [runs, setRuns] = useState();
    const [loadErr, setLoadErr] = useState();

    useEffect(() => {
        fetch('/getRuns', { headers: { 'Accept': 'application/json' }, }).then((res) => res.json()).then((json) => {
            if (json.error) return setLoadErr(json.error);
            return setRuns(json.runs);
        })
    }, [])

    return (<>
        <h1>Speedrun Demonstrations Repository</h1>
        <h2>Playing games fast, well, and honest.</h2>
        <RunSearchForm title='Search by Game' action='/getRunsByGame' setRuns={setRuns} setLoadErr={setLoadErr} />
        <RunSearchForm title='Search by User' action='/getRunsByUser' setRuns={setRuns} setLoadErr={setLoadErr} />
        <span id='loadErr'>{loadErr || ''}</span>
        <ul id='runs'>
            {runs?.map((run) => <li><SpeedrunTile key={(run._id)} run={run} /></li>)}
        </ul>
    </>);
};


window.onload = () => {
    const root = createRoot(document.getElementById('content'));
    root.render(<HomePage />);
};
