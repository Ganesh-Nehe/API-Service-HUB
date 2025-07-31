// standardized response function

export const handleResponseWithoutData = (res, status, message) => {
    res.status(status).json({
        status,
        message
    });
};

export const handleResponseWithData = (res, status, message, data) => {
    res.status(status).json({
        status,
        message,
        data
    });
};

export const handleResponseWithSuccess = (res, successcode, status, message, data = null) => {
    res.status(status).json({
        successcode,
        status,
        message,
        data
    });
};
