export const uploadFile = (req, res) => {
  res.json({
    filename: req.file.filename
  });
};