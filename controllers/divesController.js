import { isValidId } from "../repositories/divesRepository.js";
import * as divesService from "../services/divesService.js";

// htmx marks every request it sends with an HX-Request header. Those get a
// piece of HTML to swap into the page; anything else (curl, a test, another
// program) still gets JSON, the same as before.
const fromHtmx = (req) => req.get("HX-Request") === "true";
const sendError = (req, res, { status, message }) => {
  if (fromHtmx(req)) {
    res.status(status).send(message);
    return;
  }
  res.status(status).json({ error: message });
};

export const index = async (req, res) => {
  const location = req.query.location;

  const dives = await divesService.listDives(location, req.user);
  if (fromHtmx(req)) {
    res.status(200).render("partials/dive-list", { dives });
    return;
  }
  res.status(200).render("dives", { dives });
};

export const create = async (req, res) => {
  const result = await divesService.createDive(req.body, req.user);

  if (!result.ok) {
    res.status(result.error.status).json({
      error: result.error.message,
    });
    return;
  }

  res.status(201).json(result.value);
};

export const show = async (req, res) => {
  const { id } = req.params;

  if (!isValidId(id)) {
    return sendError(req, res, { status: 400, message: "Invalid dive ID" });
  }

  const result = await divesService.getDiveById(id, req.user);

  if (!result.ok) {
    return sendError(req, res, result.error);
  }
  if (fromHtmx(req)) {
    res
      .status(200)
      .render("partials/dive-saved", { dive: { ...result.value } });
    return;
  }
  res.status(200).json(result.value);
};

export const update = async (req, res) => {
  const { id } = req.params;

  if (!isValidId(id)) {
    return sendError(req, res, { status: 400, message: "Invalid dive ID" });
  }

  const body = req.body ?? {};
  const payload = {
    ...body,
    diveTime:
      body.diveTime === undefined || body.diveTime === null || body.diveTime === ""
        ? body.diveTime
        : Number(body.diveTime),
    maxDepth:
      body.maxDepth === undefined || body.maxDepth === null || body.maxDepth === ""
        ? body.maxDepth
        : Number(body.maxDepth),
    decompressionTime:
      body.decompressionTime === undefined ||
      body.decompressionTime === null ||
      body.decompressionTime === ""
        ? null
        : Number(body.decompressionTime),
  };

  const result = await divesService.updateDive(id, payload, req.user);

  if (!result.ok) {
    return sendError(req, res, result.error);
  }

  if (fromHtmx(req)) {
    res.status(200).render("partials/dive-saved", {
      dive: { ...result.value },
    });
    return;
  }

  res.status(200).json(result.value);
};

export const destroy = async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) {
    return sendError(req, res, { status: 400, message: "Invalid dive ID" });
  }
  const result = await divesService.deleteDive(id, req.user);
  if (!result.ok) return sendError(req, res, result.error);
  res.status(200).send("");
};

export const edit = async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) {
    return sendError(req, res, {
      status: 400,
      message: "Edit Attempt: Invalid dive id",
    });
  }
  const result = await divesService.getDiveForEdit(id, req.user);
  if (!result.ok) return sendError(req, res, result.error);
  res.status(200).render("partials/dive-edit.ejs", { dive: result.value });
};
