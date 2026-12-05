import React from 'react';
import { createRoot } from 'react-dom/client';


const AccountPage = () => {
    return(<div>test</div>)
};


window.onload = () => {
    const root = createRoot(document.getElementById('content'));

    root.render(<AccountPage />);
};
