const throwError = (message: string, statusCode: number) => {
    const error = new Error(message);

    (error as any).statusCode = statusCode;

    return error;
}

export default throwError;