export const okResponse = 200;                      //GET/PUT requests where data is returned

export const createResponse = 201;                  //After POST (e.g., inserting a new record)

export const noContentResponse = 204;               //DELETE or PUT where no response body is needed

export const badRequestResponse = 400;              //Missing fields, wrong format, etc.

export const unauthorizedResponse = 401;            //No or invalid token

export const forbiddenResponse = 403;               //User logged in, but lacks permission

export const notFoundResponse = 404;                //Requested item (e.g., plant ID) doesn't exist

export const conflictResponse = 409;                //Duplicate data, e.g., unique email/ID

export const errorResponse = 500;                   //Database failure, unhandled exception

export const badGatewayResponse = 502;              //If your API depends on another microservice

export const serviceUnavailableResponse = 503;      //Server overloaded or under maintenance