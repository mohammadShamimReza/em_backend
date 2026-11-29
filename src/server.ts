import express, {
    type Express
} from 'express';
import env from './config/env';
import { app } from './app';

const main = async () => {
    try {
        app.listen(env.PORT, () => {
            console.log(`Server is running on port ${env.PORT}`);
        });
    } catch (error) {
        console.error('Error starting the server:', error);
    }
}

main();
