import { USER } from "../models/user.js";
import {
    email,
    extraFields,
    password,
    phone,
    requiredFieldsPresent,
} from "../utils/validator.js";

const createUserValid = (req, res, next) => {
    const body = req.body;

    try {
        if (body.id) throw new Error("ID is not allowed");
        extraFields(body, USER);
        requiredFieldsPresent(body, USER);
        email(body.email);
        phone(body.phone);
        password(body.password);
    } catch (error) {
        res.err = error;
    } finally {
        next();
    }
    c;
};

const updateUserValid = (req, res, next) => {
    const body = req.body;

    try {
        if (body.id) throw new Error("ID is not allowed");
        if (Object.keys(body).length === 0) {
            throw new Error("At least one valid field must be present");
        }
        extraFields(body, USER);

        if (body.email) email(body.email);
        if (body.phone) phone(body.phone);
        if (body.password) password(body.password);
    } catch (error) {
        res.err = error;
    } finally {
        next();
    }
};

export { createUserValid, updateUserValid };
