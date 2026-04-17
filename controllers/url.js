const shortId = require("shortid");
const URL = require("../models/url");

//Create Short URL
const createShortUrl = async (req, res) => {
  try {
    // const { originalUrl } = req.body;
    const { originalUrl, customAlias, expiryDate } = req.body;

    if (!originalUrl) return res.status(400).json({ err: "url is required" });

    const shortCode = customAlias || shortId(6);

    const exists = await URL.findOne({ shortCode });
    if (exists) {
      return res.status(400).json({ message: 'Alias already taken' });
    }

    const newUrl = await URL.create({
      originalUrl,
      shortCode,
      expiryDate,
      createdBy: req.user._id,
    });

    res.status(201).json({
      shortUrl: `${process.env.BASE_URL}/${shortCode}`,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
    console.log(error);
  }
};

//Redirect to Original URL
const redirectUrl = async (req, res) => {
  try {
    const { shortCode } = req.params;

    const url = await URL.findOne({ shortCode });

    if (!url) {
      return res.status(404).json({ message: "Url not found" });
    }

    // ⏳ Expiry check
    if (url.expiryDate && new Date() > url.expiryDate) {
      return res.status(410).json({ message: "Link expired" });
    }

    url.clicks += 1;

    url.analytics.push({
      ip: req.ip,
      userAgent: req.headers["user-agent"],
    });

    await url.save();

    res.redirect(url.originalUrl);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const getUserUrls = async (req, res) => {
  try {
    const urls = await URL.find({ createdBy: req.user._id }).sort({
      createdAt: -1,
    });
    console.log(urls);
    console.log("hII");

    res.json(urls);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const deleteUrl = async (req, res) => {
  try {
    const url = await URL.findById(req.params.id);

    if (!url) {
      return res.status(404).json({ message: "Not found" });
    }

    if (url.createdBy.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    await url.deleteOne();

    res.json({ message: "Deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const getAnalytics = async (req, res) => {
  try {
    const url = await URL.findById(req.params.id);

    if (!url) {
      return res.status(404).json({ message: 'Not found' });
    }

    // security check
    if (url.createdBy.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    res.json({
      totalClicks: url.clicks,
      analytics: url.analytics,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { createShortUrl, redirectUrl, getUserUrls, deleteUrl, getAnalytics };
