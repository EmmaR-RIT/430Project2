import { createRoot } from 'react-dom/client';
import { useEffect, useState } from 'react';


const SubmitPage = () => {
    return (<>
    <h1>Submissions</h1>
    </>);
}


window.onload = () => {
    const root = createRoot(document.getElementById('content'));
    root.render(<SubmitPage />);
};
