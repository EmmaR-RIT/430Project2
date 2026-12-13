// Node package imports
import { Router } from 'express';

// Project imports
import { requireSecure, requiresLogin, requiresLogout } from './middleware.js';

// Controller imports
import * as accountController from './controllers/account.js';
import * as appController from './controllers/app.js';


const router = new Router();

// Routes for managing session account
router.get('/login', requireSecure, requiresLogout, accountController.loginPage);
router.post('/login', requireSecure, requiresLogout, accountController.login);
router.post('/signup', requireSecure, requiresLogout, accountController.signup);
router.get('/logout', requiresLogin, accountController.logout);

// Page GET routes for the app
router.get('/home', requireSecure, requiresLogin, appController.homePage);
router.get('/submit', requireSecure, requiresLogin, appController.submitPage);
router.get('/forums', requireSecure, requiresLogin, appController.forumsPage);
router.get('/account', requireSecure, requiresLogin, appController.accountPage);

// Routes for account management
router.get('/userAccount', requireSecure, requiresLogin, accountController.getUserAccount);
router.post('/upgradeUser', requireSecure, requiresLogin, accountController.upgradeUser);
router.post('/cancelPremium', requireSecure, requiresLogin, accountController.cancelPremium);
router.post('/changeUsername', requireSecure, requiresLogin, accountController.changeUsername);
router.post('/changePassword', requireSecure, requiresLogin, accountController.changePassword);

// GET routes for speedrun data
router.get('/getRuns', requireSecure, requiresLogin, appController.getRuns);
router.get('/getRunsByGame', requireSecure, requiresLogin, appController.getRunsByGame);
router.get('/getRunsByUser', requireSecure, requiresLogin, appController.getRunsByUser);

// submit run data
router.post('/submitRun', requireSecure, requiresLogin, appController.submitRun);

// Redirects to home if logged in or login page if not
router.get('/', requireSecure, requiresLogout, accountController.loginPage);

// 404 not found routes
router.post('/*wild', requireSecure, requiresLogin, appController.post404);
router.get('/*wild', requireSecure, requiresLogin, appController.get404);

export default router;
