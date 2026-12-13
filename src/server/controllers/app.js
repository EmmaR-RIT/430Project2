import Speedrun from '../models/Speedrun.js';
import logger from '../logger.js';

// Page get controllers
export const homePage = (req, res) => { res.render('home'); };
export const submitPage = (req, res) => { res.render('submit'); };
export const forumsPage = (req, res) => { res.render('forums'); };
export const accountPage = (req, res) => { res.render('account'); };


export const getRuns = async (req, res) => {
	try {
		const runs = await Speedrun.find({}).lean().exec();
		if (runs.length === 0) return res.status(404).json({ error: 'No runs were found' });
		return res.json(runs);
	}
	catch (err) {
		logger.error(`MongoDB error in getRuns: ${err}`);
		return res.status(500).json({ error: 'Server error updating data' });
	}
};


export const getRunsByGame = async (req, res) => {
	if (!req.query.q) return res.status(400).json({ error: 'Please provide query parameters' });
	try {
		const runs = await Speedrun.find({ game: req.query.q }).lean().exec();
		if (runs.length === 0) return res.status(404).json({ error: `No runs for the game ${req.query.q} were found` });
		return res.json(runs);
	}
	catch (err) {
		logger.error(`MongoDB error in getRuns: ${err}`);
		return res.status(500).json({ error: 'Server error updating data' });
	}
};


export const getRunsByUser = async (req, res) => {
	if (!req.query.q) return res.status(400).json({ error: 'Please provide query parameters' });
	try {
		const runs = await Speedrun.find({ user: req.query.q }).lean().exec();
		if (runs.length === 0) return res.status(404).json({ error: `No runs by the user ${req.query.q} were found` });
		return res.json(runs);
	}
	catch (err) {
		logger.error(`MongoDB error in getRuns: ${err}`);
		return res.status(500).json({ error: 'Server error updating data' });
	}
};


export const submitRun = async (req, res) => {
	if (!req.body.user || !req.body.game || !req.body.time || !req.body.videoLink || !req.body.owner) res.status(400).json({ error: 'Missing query parameters' });

	try {
		const newRun = new Speedrun(req.body);
		await newRun.save();
		return res.status(201).json({ message: 'Run submitted' });
	}
	catch (err) {
		logger.error(`MongoDB error in submitRun: ${err}`);
		return res.status(500).json({ error: 'Server error submitting data' });
	}
};


// Not found controllers
export const get404 = (req, res) => {
	// send html if looking for a page, else send json
	if (req.accepts('html')) res.status(404).render('error', { code: '404 Not Found', message: `Cannot GET ${req.path}; it may not exist` });
	else res.status(404).json({ error: `${req.path} does not exist` });
};

export const post404 = (req, res) => { res.status(404).json({ error: `Cannot POST to ${req.path}; it may not exist` }); };
