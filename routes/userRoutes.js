import { Router } from "express";
import { userService } from "../services/userService.js";
import {
    createUserValid,
    updateUserValid,
} from "../middlewares/user.validation.middleware.js";
import { responseMiddleware } from "../middlewares/response.middleware.js";

const router = Router();

router.get(
    "/",
    (req, res, next) => {
        try {
            res.data = userService.getUsers();
        } catch (err) {
            res.err = err;
        } finally {
            next();
        }
    },
    responseMiddleware,
);

router.get(
    "/:id",
    (req, res, next) => {
        try {
            res.data = userService.search({ id: req.params.id });
        } catch (err) {
            res.err = err;
        } finally {
            next();
        }
    },
    responseMiddleware,
);

router.post(
    "/",
    createUserValid,
    (req, res, next) => {
        try {
            res.data = userService.createUser(req.body);
        } catch (err) {
            res.err = err;
        } finally {
            next();
        }
    },
    responseMiddleware,
);

router.patch(
    "/:id",
    updateUserValid,
    (req, res, next) => {
        try {
            res.data = userService.updateUser(req.params.id, req.body);
        } catch (err) {
            res.err = err;
        } finally {
            next();
        }
    },
    responseMiddleware,
);

router.delete(
    "/:id",
    (req, res, next) => {
        try {
            res.data = userService.removeUser(req.params.id);
        } catch (err) {
            res.err = err;
        } finally {
            next();
        }
    },
    responseMiddleware,
);

export { router };
