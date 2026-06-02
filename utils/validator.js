export const extraFields = (fields, model) => {
    const allowedFields = Object.keys(model).filter((key) => key !== "id");
    const hasExtraFields = !Object.keys(fields).every((key) =>
        allowedFields.includes(key),
    );
    if (hasExtraFields) throw new Error("Request contains extra fields");
};
export const requiredFieldsPresent = (fields, model, optional = []) => {
    const allowedFields = Object.keys(model).filter(
        (key) => key !== "id" && !optional.includes(key),
    );
    const allPresent = allowedFields.every((key) => key in fields);
    if (!allPresent) throw new Error("Missing required fields");
};
export const email = (email) => {
    const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (!gmailRegex.test(email)) {
        throw new Error("Email must be a valid @gmail.com address");
    }
};
export const phone = (phone) => {
    const phoneRegex = /^\+380[0-9]{9}$/;
    if (!phoneRegex.test(phone)) {
        throw new Error("Phone number must match the format +380XXXXXXXXX");
    }
};
export const password = (password) => {
    if (typeof password !== "string" || password.length < 3) {
        throw new Error("Password must be a string with minimum 3 characters");
    }
};
export const power = (power) => {
    if (typeof power !== "number" || power < 1 || power > 100) {
        throw new Error("Power should be in range 1-100");
    }
};
export const defense = (defense) => {
    if (typeof defense !== "number" || defense < 1 || defense > 10) {
        throw new Error("Defense should be in range 1-10");
    }
};
export const health = (health) => {
    if (typeof health !== "number" || health < 80 || health > 120) {
        throw new Error("Health should be in range 80-120");
    }
};
