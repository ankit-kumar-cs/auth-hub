import { Application } from 'express';
import passport from 'passport';
import GoogleStrategy from 'passport-google-oauth20';
import { isAuthenticated } from './auth.ts';
import { User } from '../models/user.ts';
import { Request, Response } from 'express';

type GoogleUser = {
    googleId: string,
    username: string,
    name: string,
    photo: string,
    emailVerified: boolean
}

export const configureSSO = (app: Application): void => {
    app.use(passport.initialize());
    app.use(passport.session());

    passport.use(new GoogleStrategy.Strategy({
        clientID: process.env.GOOGLE_SSO_CLIENT_ID,
        clientSecret: process.env.GOOGLE_SSO_CLIENT_SECRET,
        callbackURL: '/auth/google/callback'
    }, function (accessToken, refreshToken, user, cb) {
        const userProfile = {
                googleId: user.id,
                username: user.emails[0].value,
                name: user.displayName,
                photo: user.photos[0].value,
                emailVerified: user.emails[0].verified
            }
        return cb(null, userProfile);
    }))

    passport.serializeUser(async (user: GoogleUser, done) => {
        console.log('serializeUser called req.user', user);
        const userInfo = await User.find({ username: user.username });
        console.log('userInfo from db', userInfo);
        if (!userInfo[0]?._id.toString()) {
            console.log('User does not exists. Creating the user')
            const newUser = new User(user);
            try {
                const createdUser = await newUser.save();
                console.log('User created successfully');
                done(null, createdUser);
            } catch (error) {
                console.log('error occured during creating the user');
                done(error);
            }
        }
        else done(null, userInfo[0]._id);
    })
    passport.deserializeUser(async (userId: number, done) => {
        console.log('deserializeUser called', userId);

        const userInfo = await User.findById(userId, { emailVerified: 1, username: 1, name: 1, photo: 1 });
        done(null, userInfo);
    })

    app.get('/', (req, res) => {
        res.send('<a href="/auth/google">Authenticate with Google</a>');
    });

    app.get('/auth/google',
        passport.authenticate('google', { scope: ['email', 'profile'], prompt: 'select_account' }) // We ask for email and profile info
    );

    app.get('/auth/google/callback',
        passport.authenticate('google', {
            successRedirect: 'http://localhost:5173',
            failureRedirect: '/auth/failure',
        })
    );

    app.get('/auth/failure', (req, res) => {
        res.send('Something went wrong...');
    });

    app.get('/protected', isAuthenticated, (req: Request, res: Response) => {
        res.redirect('http://localhost:5173')
    });
}