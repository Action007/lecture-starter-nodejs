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
        const all = fighterRepository.getAll();
        const exists = all.find(
            (fighter) => fighter.name.toLowerCase() === data.name.toLowerCase(),
        );
        if (exists) throw new Error("Fighter already exists");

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
        return { success: true };
    }
}

const fighterService = new FighterService();

export { fighterService };
