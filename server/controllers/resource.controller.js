import errorHandler from "../helpers/dbErrorHandler.js";

// Accepts firstName/lastName from the React forms as well as firstname/lastname.
const normalizeFields = (body) => {
  const fields = { ...body };
  if (fields.firstname === undefined && fields.firstName !== undefined) {
    fields.firstname = fields.firstName;
  }
  if (fields.lastname === undefined && fields.lastName !== undefined) {
    fields.lastname = fields.lastName;
  }
  delete fields.firstName;
  delete fields.lastName;
  delete fields._id;
  delete fields.created;
  delete fields.updated;
  return fields;
};

const handleError = (res, error) => {
  const status =
    error.code === 11000
      ? 409
      : error.name === "ValidationError" || error.name === "CastError"
        ? 400
        : 500;
  return res.status(status).json({ error: errorHandler.getErrorMessage(error) });
};

// Generic CRUD controller shared by Contact, Project and Qualification.
const createResourceController = (Model) => ({
  create: async (req, res) => {
    try {
      const resource = await Model.create(normalizeFields(req.body));
      return res.status(201).json(resource);
    } catch (error) {
      return handleError(res, error);
    }
  },
  list: async (_req, res) => {
    try {
      const resources = await Model.find().sort({ created: -1 });
      return res.json(resources);
    } catch (error) {
      return handleError(res, error);
    }
  },
  getById: async (req, res) => {
    try {
      const resource = await Model.findById(req.params.id);
      if (!resource) return res.status(404).json({ error: "Record not found." });
      return res.json(resource);
    } catch (error) {
      return handleError(res, error);
    }
  },
  update: async (req, res) => {
    try {
      const resource = await Model.findByIdAndUpdate(
        req.params.id,
        normalizeFields(req.body),
        { new: true, runValidators: true },
      );
      if (!resource) return res.status(404).json({ error: "Record not found." });
      return res.json(resource);
    } catch (error) {
      return handleError(res, error);
    }
  },
  remove: async (req, res) => {
    try {
      const resource = await Model.findByIdAndDelete(req.params.id);
      if (!resource) return res.status(404).json({ error: "Record not found." });
      return res.json({ message: "Record deleted successfully." });
    } catch (error) {
      return handleError(res, error);
    }
  },
  removeAll: async (_req, res) => {
    try {
      const result = await Model.deleteMany({});
      return res.json({ deletedCount: result.deletedCount });
    } catch (error) {
      return handleError(res, error);
    }
  },
});

export default createResourceController;
