export const responseWrapper = (
    errorMessage = null,
    body: any,
    name: string,
    origin: any,
    statusCode: number = 200,
) => {
    let data: any = {};
    let newObj: any = {};
    //console.log("body::", body);
    //console.log("errorMessage::", errorMessage);
    if (errorMessage === null) {
        data = body;
    } else {
        console.log('errorMessage::', statusCode, errorMessage);
        data = errorMessage;
    }

    if (
        data &&
        data.message &&
        (data.message.includes('TokenExpiredError') || statusCode == 403)
    ) {
        return {
            statusCode: 403,
            body: {
                success: false,
                message: data.message || 'Your token is expired',
            },
            headers: {
                'Access-Control-Allow-Origin': '*',
                'X-Frame-Options': 'DENY',
                'Cache-control': 'no-store',
                Pragma: 'no-cache',
                'Content-Security-Policy': 'default-src https:',
            },
        };
    } else {
        return {
            statusCode: statusCode,
            body: data,
            headers: {
                'Access-Control-Allow-Origin': '*',
                'X-Frame-Options': 'DENY',
                'Cache-control': 'no-store',
                Pragma: 'no-cache',
                'Content-Security-Policy': 'default-src https:',
            },
        };
    }
};

