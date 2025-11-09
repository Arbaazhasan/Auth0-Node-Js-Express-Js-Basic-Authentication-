

import pkg from "express-openid-connect";
const { auth, requiresAuth } = pkg;
import express from "express"

const app = express();

const config = {
    authRequired: false,
    auth0Logout: true,
    secret: 'a long, randomly-generated string stored in env',
    baseURL: 'http://localhost:3000',
    clientID: '5uZIrxbaU1293dMnZTT5Vzjj1GTdIT5W',
    issuerBaseURL: 'https://dev-ag4ox578molyvsk3.us.auth0.com'
};

// auth router attaches /login, /logout, and /callback routes to the baseURL
app.use(auth(config));

// for Login use -> localhost:3000/login 
// for Logout use -> localhost:3000/logout 

// req.isAuthenticated is provided from the auth router
app.get('/', (req, res) => {
    res.send(req.oidc.isAuthenticated() ? 'Logged in' : 'Logged out');
});



app.get('/profile', requiresAuth(), (req, res) => {
    res.send(JSON.stringify(req.oidc.user));
});

app.listen(3000, () => {
    console.log("Server running on port 5000");
}); 
