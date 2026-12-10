import Account from '../models/Account.js';
import logger from '../logger.js';

// Basic GET route controllers
export const loginPage = (req, res) => { res.render('login'); };

export const logout = (req, res) => {
	req.session.destroy();
	return res.redirect('/');
};


export const login = (req, res) => {
	const username = `${req.body.username}`;
	const pass = `${req.body.pass}`;

	// Check if submission is valid
	if (!username || !pass) return res.status(400).json({ error: 'All fields are required' });

	return Account.authenticate(username, pass, (err, account) => {
		if (err || !account) return res.status(401).json({ error: 'Wrong username or password' });
		req.session.account = Account.toAPI(account);
		return res.json({ redirect: '/home' });
	});
};


export const signup = async (req, res) => {
	const username = `${req.body.username}`;
	const pass = `${req.body.pass}`;
	const pass2 = `${req.body.pass2}`;

	// Check if submission is valid
	if (!username || !pass || !pass2) return res.status(400).json({ error: 'All fields are required' });
	if (pass !== pass2) return res.status(400).json({ error: 'Passwords do not match!' });

	try {
		const hash = await Account.generateHash(pass);
		const newAccount = new Account({ username, password: hash });
		await newAccount.save();
		req.session.account = Account.toAPI(newAccount);
		return res.json({ redirect: '/home' });
	}
	catch (err) {
		if (err.code === 11000) return res.status(400).json({ error: 'Username already in use!' });

		logger.error('Error saving account to the database');
		logger.error(err);
		return res.status(500).json({ error: 'A server error has occurred' });
	}
};

// Get user account data from the database
export const getUserAccount = async (req, res) => {
	try {
		const data = await Account.findOne({ _id: req.session.account._id }, { password: 0 }).lean().exec();
		res.json(data);
	}
	catch (err) {
		logger.error(`MongoDB error in getUserAccount: ${err}`);
		res.status(500).json({ error: 'Error retrieving data' });
	}
};


export const upgradeUser = async (req, res) => {
	try {
		await Account.updateOne({ _id: req.session.account._id }, { $set: { isPremium: true } }).exec();
		res.json({ message: 'updated' });
	}
	catch (err) {
		logger.error(`MongoDB error in upgradeUser: ${err}`);
		res.status(500).json({ error: 'Error updating data' });
	}
};


export const cancelPremium = async (req, res) => {
	try {
		await Account.updateOne({ _id: req.session.account._id }, { $set: { isPremium: false } }).exec();
		res.json({ message: 'updated' });
	}
	catch (err) {
		logger.error(`MongoDB error in cancelPremium: ${err}`);
		res.status(500).json({ error: 'Error updating data' });
	}
};


export const changeUsername = async (req, res) => {
	if (!req.body.user1 || !req.body.user2) return res.status(400).json({ error: 'Both fields need to be filled' });
	else if (req.body.user1 !== req.body.user2) return res.status(400).json({ error: 'Both fields need to match' });

	try {
		const users = await Account.findOne({ username: req.body.user1 }).lean().exec();
		if (users) return res.status(400).json({ error: 'Username already in use' });
	}
	catch (err) {
		logger.error(`MongoDB error in changeUsername: ${err}`);
		return res.status(500).json({ error: 'Server error updating data' });
	}

	try {
		await Account.updateOne({ _id: req.session.account._id }, { $set: { username: req.body.user1 } }).exec();
		req.session.destroy();
		return res.json({ message: 'updated' });
	}
	catch (err) {
		logger.error(`MongoDB error in changeUsername: ${err}`);
		return res.status(500).json({ error: 'Server error updating data' });
	}
};


export const changePassword = async (req, res) => {
	if (!req.body.pass1 || !req.body.pass2) return res.status(400).json({ error: 'Both fields need to be filled' });
	else if (req.body.pass1 !== req.body.pass2) return res.status(400).json({ error: 'Both fields need to match' });

	try {
		const hash = await Account.generateHash(req.body.pass1);
		await Account.updateOne({ _id: req.session.account._id }, { $set: { password: hash } }).exec();
		req.session.destroy();
		return res.json({ message: 'updated' });
	}
	catch (err) {
		logger.error(`MongoDB error in changePassword: ${err}`);
		return res.status(500).json({ error: 'Server error updating data' });
	}
};
