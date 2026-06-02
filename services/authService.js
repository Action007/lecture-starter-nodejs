import { userService } from "./userService.js";

class AuthService {
    login(userData) {
        const user = userService.search({ email: userData.email });
        if (!user || user.password !== userData.password) {
            const err = new Error("Invalid credentials");
            err.status = 401;
            throw err;
        }
        const { password, ...safeUser } = user;
        return safeUser;
    }
}

const authService = new AuthService();

export { authService };
