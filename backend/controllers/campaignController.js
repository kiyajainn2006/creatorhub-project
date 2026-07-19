const { Campaign, Brand, User } = require("../models");

// GET /api/campaigns  (creator: their campaigns, brand: campaigns they posted)
exports.listMyCampaigns = async (req, res) => {
  const where = req.user.role === "brand" ? { brandId: req.user.id } : { creatorId: req.user.id };
  const campaigns = await Campaign.findAll({
    where,
    include: [
      { model: Brand, attributes: ["id", "companyName", "logo"] },
      { model: User, attributes: ["id", "name", "profileImage"] },
    ],
    order: [["createdAt", "DESC"]],
  });
  res.json(campaigns);
};

// PUT /api/campaigns/:id/status  { status: Accepted|Rejected|Completed }
exports.updateStatus = async (req, res) => {
  const campaign = await Campaign.findByPk(req.params.id);
  if (!campaign) return res.status(404).json({ message: "Campaign not found" });
  campaign.status = req.body.status;
  await campaign.save();
  res.json(campaign);
};

// PUT /api/campaigns/:id/deliverable  { deliverableUrl }
exports.uploadDeliverable = async (req, res) => {
  const campaign = await Campaign.findByPk(req.params.id);
  if (!campaign) return res.status(404).json({ message: "Campaign not found" });
  campaign.deliverableUrl = req.body.deliverableUrl;
  await campaign.save();
  res.json(campaign);
};

// GET /api/campaigns/calendar  -> shoots, deadlines, posting dates for logged-in creator
exports.getCalendar = async (req, res) => {
  const campaigns = await Campaign.findAll({
    where: { creatorId: req.user.id },
    attributes: ["id", "title", "shootDate", "postingDate", "deadline", "status"],
  });
  res.json(campaigns);
};
