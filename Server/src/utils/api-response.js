class ApiResponse{
    constructor(statusCode, data, message="Success ho gya h, bs kr kitna check krega"){
        this.statusCode = statusCode;
        this.data = data;
        this.message = message;
        this.success = statusCode < 400;
    }
}

export {ApiResponse};