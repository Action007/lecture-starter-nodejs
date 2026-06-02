import { FIGHTER } from "../models/fighter.js";
import {
    defense,
    extraFields,
    health,
    power,
    requiredFieldsPresent,
} from "../utils/validator.js";

const createFighterValid = (req, res, next) => {
    const body = req.body;

    try {
        if (body.id) throw new Error("ID field is not allowed");
        extraFields(body, FIGHTER);
        requiredFieldsPresent(body, FIGHTER, ["health"]);

        power(body.power);
        defense(body.defense);
        if (body.health) health(body.health);
    } catch (error) {
        res.err = error;
    } finally {
        next();
    }
};

const updateFighterValid = (req, res, next) => {
    const body = req.body;

    try {
        if (body.id) throw new Error("ID field is not allowed");
        if (Object.keys(body).length === 0) {
            throw new Error("At least one valid field must be present");
        }
        extraFields(body, FIGHTER);

        if (body.power) power(body.power);
        if (body.defense) defense(body.defense);
        if (body.health) health(body.health);
    } catch (error) {
        res.err = error;
    } finally {
        next();
    }
};

export { createFighterValid, updateFighterValid };
