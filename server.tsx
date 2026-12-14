const express = require('express');
const cors = require('cors');
const shortid = require('shortid');
const { PrismaClient } = require('@prisma/client');
const bodyParser = require('body-parser');
const validator = require('validator');

const prismaDB = new PrismaClient();
const PORT = process.env.PORT || 8080;
const BASE_URL = (process.env.BASE_URL || `http://localhost:${PORT}`).replace(/\/+$/, '');

async function getUrl(id) {
  return prismaDB.url.findFirst({
    where: {
      shortid: `${BASE_URL}/s/${id}`,
    },
  });
}

async function createUrl(shortUrl, originalUrl) {
  return prismaDB.url.create({
    data: {
      shortid: shortUrl,
      orgUrl: originalUrl,
    },
  });
}

const app = express();

app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.get('/s/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const entry = await getUrl(id);
    if (!entry) {
      return res.status(404).json({ error: 'Short URL not found' });
    }
    return res.redirect(entry.orgUrl);
  } catch (err) {
    console.error('Redirect error:', err);
    return res.redirect('/');
  }
});

app.post('/shorten', async (req, res) => {
  const originalURL = req.body.url;
  if (!originalURL || !validator.isURL(originalURL, { require_protocol: true })) {
    return res.status(400).json({ error: 'Please provide a valid URL including http:// or https://' });
  }

  const genId = shortid.generate();
  const shortUrl = `${BASE_URL}/s/${genId}`;

  try {
    await createUrl(shortUrl, originalURL);
    return res.json(shortUrl);
  } catch (err) {
    console.error('Shorten error:', err);
    return res.status(500).json({ error: 'Failed to shorten URL' });
  }
});

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
