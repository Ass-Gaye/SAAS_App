export const validateCreateCrop = (req, res, next) => {
  const errors = [];
  const body = req.body || {};

  if (!body.name || typeof body.name !== "string" || body.name.trim().length < 2) {
    errors.push({ field: "name", message: "name is required (min 2 characters)" });
  }

  if (body.scientificName && typeof body.scientificName !== "string") {
    errors.push({ field: "scientificName", message: "must be a string" });
  }

  if (body.description && typeof body.description !== "string") {
    errors.push({ field: "description", message: "must be a string" });
  }

  if (body.season && typeof body.season !== "string") {
    errors.push({ field: "season", message: "must be a string" });
  }

  // Basic nested validation for pests.create
  if (body.pests) {
    const pests = body.pests;
    if (pests.create && !Array.isArray(pests.create)) {
      errors.push({ field: "pests.create", message: "must be an array" });
    } else if (pests.create) {
      pests.create.forEach((p, i) => {
        if (!p.name || typeof p.name !== "string") {
          errors.push({ field: `pests.create[${i}].name`, message: "name is required for pest" });
        }
      });
    }
    if (pests.connect && !Array.isArray(pests.connect)) {
      errors.push({ field: "pests.connect", message: "must be an array" });
    }
  }

  // Basic nested validation for advisories.create
  if (body.advisories) {
    const advisories = body.advisories;
    if (advisories.create && !Array.isArray(advisories.create)) {
      errors.push({ field: "advisories.create", message: "must be an array" });
    } else if (advisories.create) {
      advisories.create.forEach((a, i) => {
        if (!a.title || typeof a.title !== "string") {
          errors.push({ field: `advisories.create[${i}].title`, message: "title is required for advisory" });
        }
        if (!a.content || typeof a.content !== "string") {
          errors.push({ field: `advisories.create[${i}].content`, message: "content is required for advisory" });
        }
        if (!a.category || typeof a.category !== "string") {
          errors.push({ field: `advisories.create[${i}].category`, message: "category is required for advisory" });
        }
      });
    }
    if (advisories.connect && !Array.isArray(advisories.connect)) {
      errors.push({ field: "advisories.connect", message: "must be an array" });
    }
  }

  if (errors.length) return res.status(400).json({ message: "Validation error", errors });

  // trim strings
  if (body.name) body.name = body.name.trim();
  if (body.scientificName) body.scientificName = body.scientificName.trim();
  if (body.description) body.description = body.description.trim();
  if (body.season) body.season = body.season.trim();

  req.body = body;
  return next();
};
