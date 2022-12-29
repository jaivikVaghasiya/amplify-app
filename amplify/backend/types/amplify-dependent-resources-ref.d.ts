export type AmplifyDependentResourcesAttributes = {
    "api": {
        "usercrud": {
            "GraphQLAPIKeyOutput": "string",
            "GraphQLAPIIdOutput": "string",
            "GraphQLAPIEndpointOutput": "string"
        }
    },
    "function": {
        "usercrudlayer": {
            "Arn": "string"
        },
        "user": {
            "Name": "string",
            "Arn": "string",
            "Region": "string",
            "LambdaExecutionRole": "string"
        }
    }
}