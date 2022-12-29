/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const addUser = /* GraphQL */ `
  mutation AddUser($input: user) {
    addUser(input: $input) {
      statusCode
      body
      headers
    }
  }
`;
export const updateUser = /* GraphQL */ `
  mutation UpdateUser($input: UpdateUser) {
    updateUser(input: $input) {
      statusCode
      body
      headers
    }
  }
`;
export const deleteUser = /* GraphQL */ `
  mutation DeleteUser($_id: String) {
    deleteUser(_id: $_id) {
      statusCode
      body
      headers
    }
  }
`;
