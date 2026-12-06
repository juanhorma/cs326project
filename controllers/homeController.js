import * as statsService from "../services/statsService.js";

export const index = async (req, res) => {
  const stats = await statsService.getStats(req.user);
  res.status(200).render("homepage", { stats });
};
