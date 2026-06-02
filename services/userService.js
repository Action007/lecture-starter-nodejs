import { userRepository } from "../repositories/userRepository.js";

class UserService {
    getUsers() {
        return userRepository.getAll().map((user) => this.stripPassword(user));
    }

    search(search) {
        const item = userRepository.getOne(search);
        if (!item) {
            return null;
        }
        return item;
    }

    createUser(data) {
        const userWithEmail = userRepository.getOne({ email: data.email });
        const userWithPhone = userRepository.getOne({ phone: data.phone });

        if (userWithEmail || userWithPhone) {
            throw new Error("User already exists");
        }

        const created = userRepository.create(data);
        return this.stripPassword(created);
    }

    updateUser(id, dataToUpdate) {
        const user = userRepository.getOne({ id });

        if (!user) {
            const err = Error("User not found");
            err.status = 404;
            throw err;
        }

        const updated = userRepository.update(id, dataToUpdate);
        return this.stripPassword(updated);
    }

    removeUser(id) {
        const user = userRepository.getOne({ id });

        if (!user) {
            const err = new Error("User not found");
            err.status = 404;
            throw err;
        }

        userRepository.delete(id);
        return { success: true };
    }

    stripPassword(user) {
        const { password, ...safeUser } = user;
        return safeUser;
    }
}

const userService = new UserService();

export { userService };
