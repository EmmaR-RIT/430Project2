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
                        else setRuns(json);
                    });
            }
            return false;
        }}
        action={action}
        method='GET'
        className='navbar-item'
    >
        <label className='label' htmlFor='query'>{title}: </label>
        <div className='control'><input className='input' id='query' type='text' name='query' placeholder={title} /></div>
        <input className='button is-link' type='submit' value='Search' />
    </form>);
}


const HomePage = () => {
    const [runs, setRuns] = useState();
    const [loadErr, setLoadErr] = useState();

    useEffect(() => {
        fetch('/getRuns', { headers: { 'Accept': 'application/json' }, }).then((res) => res.json()).then((json) => {
            if (json.error) return setLoadErr(json.error);
            return setRuns(json);
        })
    }, [])

    return (<>
        <section className='hero'>
            <div className='hero-body'>
                <h1 className='title'>Speedrun Demonstrations Repository</h1>
                <h2 className='subtitle'>Playing games fast, well, and honest.</h2>
            </div>
        </section>
        <div className='section is-small'>
            <div className='box navbar'>
                <RunSearchForm title='Search by Game' action='/getRunsByGame' setRuns={setRuns} setLoadErr={setLoadErr} />
                <RunSearchForm title='Search by User' action='/getRunsByUser' setRuns={setRuns} setLoadErr={setLoadErr} />
            </div>
            <span className='help is-danger' id='loadErr'>{loadErr || ''}</span>
        </div>
        <ul className=' section is-small grid is-gap-6' id='runs'>
            {runs?.map((run) => <li className='cell'><SpeedrunTile key={run._id} run={run} /></li>)}
        </ul>
    </>);
};


window.onload = () => {
    const root = createRoot(document.getElementById('content'));
    root.render(<HomePage />);
};
