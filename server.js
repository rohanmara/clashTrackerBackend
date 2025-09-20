const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = 5700;

// Replace with your actual Clash of Clans API key
const API_KEY = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzUxMiIsImtpZCI6IjI4YTMxOGY3LTAwMDAtYTFlYi03ZmExLTJjNzQzM2M2Y2NhNSJ9.eyJpc3MiOiJzdXBlcmNlbGwiLCJhdWQiOiJzdXBlcmNlbGw6Z2FtZWFwaSIsImp0aSI6IjljYzM4MmRjLWI4OGUtNDlhMS04NDg1LTgxMTY5M2JhYmVjMSIsImlhdCI6MTc1NzIyODY2MCwic3ViIjoiZGV2ZWxvcGVyL2MyZjNiMjNhLTViODQtYmUyZS0wNjg2LTU2ODY1NjZlYTdmNCIsInNjb3BlcyI6WyJjbGFzaCJdLCJsaW1pdHMiOlt7InRpZXIiOiJkZXZlbG9wZXIvc2lsdmVyIiwidHlwZSI6InRocm90dGxpbmcifSx7ImNpZHJzIjpbIjQ5LjIwNy4yMzAuMjAyIl0sInR5cGUiOiJjbGllbnQifV19.ZLuCtCUqSnDaPqdImkE3XkhZHEgaqnHQV5L8S4m0i1CrMkknVj3GyVXv0uUDnZKyjpFlM5yRIo52czB3qUPEeg';

app.use(cors());

app.get('/api/clans/:tag', async (req, res) => {
  // Accept tag with or without #
  let tag = req.params.tag;
  if (!tag.startsWith('#')) tag = '#' + tag;
  const encodedTag = encodeURIComponent(tag);
  console.log(encodedTag)
  try {
    const response = await axios.get(
      `https://api.clashofclans.com/v1/clans/${encodedTag}`,
      {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );
    console.log(res);
    res.json(response.data);
  } catch (err) {
    console.log(err);
    res.status(err.response?.status || 500).json({ error: err.response?.data || err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Clash of Clans proxy running on http://localhost:${PORT}`);
});