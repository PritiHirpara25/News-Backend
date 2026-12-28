declare global {
    namespace Express {
        interface User {
            id: string;
            fullname: string;
            role: "author" | "admin";
        }

        interface Request {
            user?: User;
        }
    }
}

export {};