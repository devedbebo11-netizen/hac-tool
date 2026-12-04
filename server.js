const express = require('express');
const multer = require('multer');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Configure Multer for file uploads
const upload = multer({ dest: 'uploads/' });

app.post('/upload', upload.single('file'), (req, res) => {
  // Process the uploaded file here...
  const file = req.file;
  if (!file) {
    return res.status(400).send('No file uploaded.');
  }

  // Send a response indicating success or failure
  res.send(`File has been uploaded successfully!`);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
