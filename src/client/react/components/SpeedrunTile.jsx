import React from "react";

const SpeedrunTile = ({ run }) => {
    return (<section id={run._id}>
        <h1>{run.game} in {run.time}</h1>
        <h2>Done by {run.user}</h2>
        <a href={run.videoLink}>Watch here</a>
    </section>);
}

export default SpeedrunTile;