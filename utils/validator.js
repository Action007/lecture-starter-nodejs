export const extraFields = (fields, model) => {
    const allowedFields = Object.keys(model).filter((key) => key !== "id");
    const hasExtraFields = !Object.keys(fields).every((key) =>
        allowedFields.includes(key),
    );
    if (hasExtraFields) throw new Error("Request contains extra fields");
};
export const requiredFieldsPresent = (fields, model) => {
    const allowedFields = Object.keys(model).filter((key) => key !== "id");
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
