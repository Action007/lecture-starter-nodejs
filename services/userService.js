import { userRepository } from "../repositories/userRepository.js";

class UserService {
    getUsers() {
        const users = userRepository.getAll();
        return users;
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

        data.id = userRepository.generateId();
        return userRepository.create(data);
    }

    updateUser(id, dataToUpdate) {
        const user = userRepository.getOne({ id });

        if (!user) {
            const err = Error("User not found");
            err.status = 404;
            throw err;
        }

        return userRepository.update(id, dataToUpdate);
    }

    removeUser(id) {
        const user = userRepository.getOne({ id });

        if (!user) {
            const err = new Error("User not found");
            err.status = 404;
            throw err;
        }

        userRepository.delete(id);
    }
}

const userService = new UserService();

export { userService };
