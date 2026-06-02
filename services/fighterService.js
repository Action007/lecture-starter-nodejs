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

    createFighter(data) {
        const fighter = fighterRepository.getOne({ name: data.name });

        if (fighter) {
            throw new Error("Fighter already exists");
        }
        data.id = fighterRepository.generateId();
        return fighterRepository.create(data);
    }

    updateFighter(id, dataToUpdate) {
        const fighter = fighterRepository.getOne({ id });

        if (!fighter) {
            const err = Error("Fighter not found");
            err.status = 404;
            throw err;
        }

        return fighterRepository.update(id, dataToUpdate);
    }

    removeFighter(id) {
        const fighter = fighterRepository.getOne({ id });

        if (!fighter) {
            const err = Error("Fighter not found");
            err.status = 404;
            throw err;
        }

        fighterRepository.delete(id);
    }
}

const fighterService = new FighterService();

export { fighterService };
