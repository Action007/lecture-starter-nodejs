import { fighterRepository } from "../repositories/fighterRepository.js";

class FighterService {
    getFighters() {
        return fighterRepository.getAll();
    }

    getFighter(search) {
        const item = fighterRepository.getOne(search);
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

        return userRepository.create(data);
    }

    updateUser(id, dataToUpdate) {
        const user = userRepository.getOne({ id });

        if (!user) {
            throw new Error("User not found");
        }

        return userRepository.update(id, dataToUpdate);
    }

    removeUser(id) {
        const user = userRepository.getOne({ id });

        if (!user) {
            throw new Error("User not found");
        }

        userRepository.delete(id);
    }
}

const fighterService = new FighterService();

export { fighterService };
