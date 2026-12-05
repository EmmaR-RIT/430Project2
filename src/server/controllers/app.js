import Account from '../models/Account.js';
import logger from '../logger.js';

// Page get controllers
export const homePage = (req, res) => { res.render('home'); };
export const gamesPage = (req, res) => { res.render('games'); };
export const submitPage = (req, res) => { res.render('submit'); };
export const forumsPage = (req, res) => { res.render('forums'); };
export const accountPage = (req, res) => { res.render('account'); };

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
