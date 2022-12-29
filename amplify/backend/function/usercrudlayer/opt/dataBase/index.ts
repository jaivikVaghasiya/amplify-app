import { set, connect } from 'mongoose';

/**
 * Make Connection with dataBase
 */
export const ConnectToDataBase: any = (url: string) => {
    try {
        set('strictQuery', false);
        connect(url)
        console.log("Database connection Successful");
    } catch (error: any) {
        console.log("Database connection failed")
        console.log('error :>> ', error);
        throw new Error(error.message);
    }
};