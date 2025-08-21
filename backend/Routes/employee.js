router.post('/add', upload.single('image'), async (req, res) => {
  try {
    // ...existing code to create employee...
    // After uploading, Cloudinary URL is in req.file.path or req.file.url
    const imageUrl = req.file.path; // or req.file.url depending on your setup
    // Save imageUrl to your employee model/document
    // ...
    res.status(200).json({ message: "Employee added", imageUrl });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});