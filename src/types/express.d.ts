declare global {
    namespace Express {
        interface User {
            _id: string;
            fullname: string;
            role: "author" | "admin";
        }

        interface Request {
            user?: User;
        }
    }
}

export {};