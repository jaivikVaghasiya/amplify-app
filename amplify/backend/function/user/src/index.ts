import { responseWrapper } from '/opt/utils';
import { ConnectToDataBase } from '/opt/dataBase';
import { userModel } from '/opt/models';
import { API, graphqlOperation, AmplifyEvent, Context } from 'aws-amplify';
import * as AWS from 'aws-sdk';
let secretsManager: any = new AWS.SecretsManager();
let SM_EXAMPLE_DATABASE_CREDENTIALS: string = 'mongodbUrl';

export const handler = async (event: AmplifyEvent, context: Context) => {
    context.callbackWaitsForEmptyEventLoop = false;

    try {
        const fieldName = event.fieldName;
        event.body = event.arguments;
        console.log('fieldName :>> ', fieldName);
        let sm: any = await secretsManager
            .getSecretValue({ SecretId: SM_EXAMPLE_DATABASE_CREDENTIALS })
            .promise();
        let credentials: any = JSON.parse(sm.SecretString)
        console.log('credentials :>> ', credentials);

        if (fieldName) {
            event.body = event.arguments;
            event.authorization = event.request.headers['x-auth-provider'];
            switch (fieldName) {
                case 'getUser':
                    ConnectToDataBase(credentials.mongoUrl)
                    return getUser(event);
                case 'addUser':
                    ConnectToDataBase(credentials.mongoUrl)
                    return addUser(event);
                case 'updateUser':
                    ConnectToDataBase(credentials.mongoUrl)
                    return updateUser(event);
                case 'deleteUser':
                    ConnectToDataBase(credentials.mongoUrl)
                    return deleteUser(event);
                default:
                    return "something went wrong"
            }
        }
    }
        return "fieldName not found"
}
    } catch (error: any) {
    return error.message
}
};

const getUser = async (event: AmplifyEvent) => {
    let responseData: any
    try {
        // ConnectToDataBase(credentials.mongoUrl)
        const data: any = await userModel.find()
        responseData = responseWrapper(
            null,
            {
                success: true,
                data: data,
                message: 'data list successful !',
            },
            null,
            null,
        );
        return responseData;
    } catch (error) {
        responseData = responseWrapper(
            { success: false, message: error.message || error, error },
            null,
            null,
            null,
            error.statusCode || 400,
        );
        return responseData;
    }
}

const addUser = async (event: AmplifyEvent) => {
    let responseData: any
    try {
        const createUser: any = await userModel.create(event.body.input)
        console.log('createUser :>> ', createUser);
        responseData = responseWrapper(
            null,
            {
                success: true,
                data: null,
                message: 'data added successfully !',
            },
            null,
            null,
        );
        return responseData
    } catch (error) {
        responseData = responseWrapper(
            { success: false, message: error.message || error, error },
            null,
            null,
            null,
            error.statusCode || 400,
        );
        return responseData;
    }
}

const updateUser = async (event: AmplifyEvent) => {
    let responseData: any
    try {
        const body: any = event.body.input
        const userData: any = await userModel.findOne({ _id: body._id })
        console.log('userData :>> ', userData);
        if (!userData) throw new Error("user not found")

        const checkUser = await userModel.findOne({
            _id: { $ne: body._id },
            name: body.name
        })
        if (checkUser) throw new Error("user already exits")
        console.log('checkUser :>> ', checkUser);

        userData.name = body.name
        userData.age = body.age
        userData.mobileNo = body.mobileNo
        await userData.save()

        responseData = responseWrapper(
            null,
            {
                success: true,
                data: null,
                message: 'data updated successfully !',
            },
            null,
            null,
        );
        console.log('responseData :>> ', responseData);
        return responseData
    } catch (error) {
        responseData = responseWrapper(
            { success: false, message: error.message || error, error },
            null,
            null,
            null,
            error.statusCode || 400,
        );
        return responseData;
    }
}

const deleteUser = async (event: AmplifyEvent) => {
    let responseData: any
    try {
        const body = event.body.input
        const deletingUser = await userModel.findOneAndDelete(event.body._id)
        if (!deletingUser) throw new Error("user not found")
        console.log('deletingUser :>> ', deletingUser);
        responseData = responseWrapper(
            null,
            {
                success: true,
                data: null,
                message: 'data deleted successfully !',
            },
            null,
            null,
        );
        return responseData
    } catch (error) {
        responseData = responseWrapper(
            { success: false, message: error.message || error, error },
            null,
            null,
            null,
            error.statusCode || 400,
        );
        return responseData;
    }
}