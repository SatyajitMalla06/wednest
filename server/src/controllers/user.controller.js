const profile = async (req, res) => {
  res.json({
    success: true,
    user: req.user,
  });
};

module.exports = {
  profile,
};