import { userService } from "./userService.js";

class AuthService {
    login(userData) {
        const user = userService.search(userData);
        if (!user) {
            const err = new Error("User not found");
            err.status = 404;
            throw err;
        }
        return user;
    }
}

const authService = new AuthService();

export { authService };
