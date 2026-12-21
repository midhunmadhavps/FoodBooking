import React from 'react';
import { createRoot } from 'react-dom/client';
import LoginScreen from './modules/authentication/LoginScreen.jsx';
import './styles.css';

createRoot(document.getElementById('root')).render(
	<React.StrictMode>
		<LoginScreen />
	</React.StrictMode>,
);